import axios from 'axios';
import { getDB, saveDB } from './mockData';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach token if it exists
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('hirehub_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Custom Mock Adapter to intercept all requests and run them against our local DB!
api.defaults.adapter = async (config) => {
  // simulate network delay (600ms) for realistic premium loading spinners
  await new Promise(resolve => setTimeout(resolve, 600));

  const { url, method, data: rawData, headers } = config;
  
  // Extract path and query parameters
  const path = url.replace(config.baseURL, '').split('?')[0];
  const searchParams = new URLSearchParams(url.split('?')[1] || '');

  let requestData = {};
  if (rawData) {
    try {
      requestData = JSON.parse(rawData);
    } catch (e) {
      requestData = rawData;
    }
  }

  // Auth validation helper
  const getAuthUser = () => {
    const authHeader = headers.Authorization || headers.common?.Authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
    const token = authHeader.split(' ')[1];
    const users = getDB('users');
    return users.find(u => `mock_token_${u.id}` === token) || null;
  };

  try {
    // --- AUTH ROUTES ---
    if (path === '/auth/login' && method === 'post') {
      const { email, password } = requestData;
      const users = getDB('users');
      const user = users.find(u => u.email === email && u.password === password);

      if (!user) {
        return {
          data: { message: 'Invalid email or password' },
          status: 401,
          statusText: 'Unauthorized',
          headers: {},
          config
        };
      }

      return {
        data: {
          token: `mock_token_${user.id}`,
          user: { 
            id: user.id, 
            name: user.name, 
            email: user.email, 
            role: user.role, 
            title: user.title, 
            location: user.location, 
            bio: user.bio, 
            skills: user.skills, 
            companyName: user.companyName, 
            website: user.website, 
            avatar: user.avatar 
          }
        },
        status: 200,
        statusText: 'OK',
        headers: {},
        config
      };
    }

    if (path === '/auth/register' && method === 'post') {
      const { name, email, password, role } = requestData;
      const users = getDB('users');

      if (users.some(u => u.email === email)) {
        return {
          data: { message: 'Email already exists' },
          status: 400,
          statusText: 'Bad Request',
          headers: {},
          config
        };
      }

      const newUser = {
        id: `user_${Date.now()}`,
        name,
        email,
        password,
        role,
        avatar: role === 'employer' 
          ? 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=150'
          : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
        title: role === 'candidate' ? 'Software Professional' : 'Recruitment Specialist',
        location: 'Remote',
        bio: role === 'candidate' 
          ? 'An eager developer looking for new opportunities.' 
          : 'Looking for top-tier talents to join our company.',
        skills: role === 'candidate' ? ['HTML', 'CSS', 'JavaScript'] : []
      };

      users.push(newUser);
      saveDB('users', users);

      return {
        data: {
          token: `mock_token_${newUser.id}`,
          user: newUser
        },
        status: 201,
        statusText: 'Created',
        headers: {},
        config
      };
    }

    // --- PROFILE ROUTE ---
    if (path === '/users/profile' && method === 'put') {
      const authUser = getAuthUser();
      if (!authUser) {
        return { data: { message: 'Unauthorized' }, status: 401, statusText: 'Unauthorized', headers: {}, config };
      }

      const users = getDB('users');
      const idx = users.findIndex(u => u.id === authUser.id);
      if (idx === -1) {
        return { data: { message: 'User not found' }, status: 404, statusText: 'Not Found', headers: {}, config };
      }

      users[idx] = { ...users[idx], ...requestData };
      saveDB('users', users);

      return {
        data: users[idx],
        status: 200,
        statusText: 'OK',
        headers: {},
        config
      };
    }

    // --- JOBS ROUTES ---
    if (path === '/jobs' && method === 'get') {
      const jobs = getDB('jobs');
      const query = searchParams.get('title') || '';
      const location = searchParams.get('location') || '';
      const type = searchParams.get('type') || '';
      const category = searchParams.get('category') || '';

      let filteredJobs = [...jobs];

      if (query) {
        filteredJobs = filteredJobs.filter(j => 
          j.title.toLowerCase().includes(query.toLowerCase()) ||
          j.company.toLowerCase().includes(query.toLowerCase())
        );
      }

      if (location) {
        filteredJobs = filteredJobs.filter(j => 
          j.location.toLowerCase().includes(location.toLowerCase())
        );
      }

      if (type && type !== 'All') {
        filteredJobs = filteredJobs.filter(j => j.type === type);
      }

      if (category && category !== 'All') {
        filteredJobs = filteredJobs.filter(j => j.category === category);
      }

      return {
        data: filteredJobs,
        status: 200,
        statusText: 'OK',
        headers: {},
        config
      };
    }

    if (path.startsWith('/jobs/') && method === 'get') {
      const jobId = path.split('/')[2];
      const jobs = getDB('jobs');
      const job = jobs.find(j => j.id === jobId);

      if (!job) {
        return {
          data: { message: 'Job not found' },
          status: 404,
          statusText: 'Not Found',
          headers: {},
          config
        };
      }

      return {
        data: job,
        status: 200,
        statusText: 'OK',
        headers: {},
        config
      };
    }

    if (path === '/jobs' && method === 'post') {
      const authUser = getAuthUser();
      if (!authUser || authUser.role !== 'employer') {
        return { data: { message: 'Unauthorized. Employer role required.' }, status: 403, statusText: 'Forbidden', headers: {}, config };
      }

      const jobs = getDB('jobs');
      const newJob = {
        id: `job_${Date.now()}`,
        ...requestData,
        company: authUser.companyName || authUser.name,
        logoBg: 'bg-indigo-600',
        postedAt: 'Just now',
        applicantsCount: 0,
        employerId: authUser.id
      };

      jobs.unshift(newJob);
      saveDB('jobs', jobs);

      return {
        data: newJob,
        status: 201,
        statusText: 'Created',
        headers: {},
        config
      };
    }

    // --- APPLICATIONS ROUTES ---
    if (path === '/applications' && method === 'get') {
      const authUser = getAuthUser();
      if (!authUser) {
        return { data: { message: 'Unauthorized' }, status: 401, statusText: 'Unauthorized', headers: {}, config };
      }

      const applications = getDB('applications');
      const jobs = getDB('jobs');

      if (authUser.role === 'employer') {
        // Employer gets applications for their jobs
        const employerJobs = jobs.filter(j => j.employerId === authUser.id).map(j => j.id);
        const rawApps = applications.filter(app => employerJobs.includes(app.jobId));
        const users = getDB('users');

        const populatedApps = rawApps.map(app => ({
          ...app,
          job: jobs.find(j => j.id === app.jobId),
          candidate: users.find(u => u.id === app.candidateId)
        }));

        return { data: populatedApps, status: 200, statusText: 'OK', headers: {}, config };
      } else {
        // Candidate gets their applications
        const candidateApps = applications.filter(app => app.candidateId === authUser.id);
        const populatedApps = candidateApps.map(app => ({
          ...app,
          job: jobs.find(j => j.id === app.jobId)
        }));

        return { data: populatedApps, status: 200, statusText: 'OK', headers: {}, config };
      }
    }

    if (path === '/applications' && method === 'post') {
      const authUser = getAuthUser();
      if (!authUser || authUser.role !== 'candidate') {
        return { data: { message: 'Unauthorized. Candidate role required.' }, status: 403, statusText: 'Forbidden', headers: {}, config };
      }

      const { jobId, notes } = requestData;
      const applications = getDB('applications');

      // Check if already applied
      if (applications.some(app => app.jobId === jobId && app.candidateId === authUser.id)) {
        return {
          data: { message: 'You have already applied for this job.' },
          status: 400,
          statusText: 'Bad Request',
          headers: {},
          config
        };
      }

      const newApp = {
        id: `app_${Date.now()}`,
        jobId,
        candidateId: authUser.id,
        status: 'Pending',
        appliedAt: new Date().toISOString(),
        notes
      };

      applications.push(newApp);
      saveDB('applications', applications);

      // Increment applicant count on job
      const jobs = getDB('jobs');
      const jobIdx = jobs.findIndex(j => j.id === jobId);
      if (jobIdx !== -1) {
        jobs[jobIdx].applicantsCount = (jobs[jobIdx].applicantsCount || 0) + 1;
        saveDB('jobs', jobs);
      }

      return {
        data: newApp,
        status: 201,
        statusText: 'Created',
        headers: {},
        config
      };
    }

    if (path.startsWith('/applications/') && method === 'put') {
      const appId = path.split('/')[2];
      const authUser = getAuthUser();
      if (!authUser || authUser.role !== 'employer') {
        return { data: { message: 'Unauthorized. Employer role required.' }, status: 403, statusText: 'Forbidden', headers: {}, config };
      }

      const { status } = requestData;
      const applications = getDB('applications');
      const appIdx = applications.findIndex(app => app.id === appId);

      if (appIdx === -1) {
        return { data: { message: 'Application not found' }, status: 404, statusText: 'Not Found', headers: {}, config };
      }

      applications[appIdx].status = status;
      saveDB('applications', applications);

      return {
        data: applications[appIdx],
        status: 200,
        statusText: 'OK',
        headers: {},
        config
      };
    }

    // Return 404 for unhandled routes
    return {
      data: { message: `Route not found: ${method.toUpperCase()} ${path}` },
      status: 404,
      statusText: 'Not Found',
      headers: {},
      config
    };

  } catch (err) {
    console.error('Mock Adapter Error:', err);
    return {
      data: { message: 'Internal Server Error' },
      status: 500,
      statusText: 'Internal Server Error',
      headers: {},
      config
    };
  }
};

export default api;
