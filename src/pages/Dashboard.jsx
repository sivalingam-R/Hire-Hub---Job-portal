import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../hooks/useAuth';
import LoadingSpinner from '../components/LoadingSpinner';
import { 
  FileText, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  PlusCircle, 
  Users, 
  MapPin, 
  DollarSign, 
  Check, 
  Eye, 
  Sparkles,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const action = searchParams.get('action');

  const [loading, setLoading] = useState(true);
  const [applications, setApplications] = useState([]);
  const [myJobs, setMyJobs] = useState([]);
  const [refresh, setRefresh] = useState(0);

  // Job Posting Form States
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Development');
  const [newLocation, setNewLocation] = useState('Remote (US)');
  const [newType, setNewType] = useState('Full-time');
  const [newSalary, setNewSalary] = useState('$100k - $120k');
  const [newDesc, setNewDesc] = useState('');
  const [newReqs, setNewReqs] = useState('');
  const [newBenefits, setNewBenefits] = useState('');
  const [submittingJob, setSubmittingJob] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        if (user.role === 'employer') {
          // Fetch jobs posted by employer (api filters internally if query parameter was added,
          // or we can filter here. Since we mock, api.js filters by employerId automatically
          // when we fetch applications or jobs). Let's fetch jobs and filter by employerId,
          // and fetch applications.
          const jobsRes = await api.get('/jobs');
          const employerJobs = jobsRes.data.filter(j => j.employerId === user.id);
          setMyJobs(employerJobs);

          const appsRes = await api.get('/applications');
          setApplications(appsRes.data);
        } else {
          // Candidate: fetch candidate applications
          const appsRes = await api.get('/applications');
          setApplications(appsRes.data);
        }
      } catch (err) {
        console.error('Error fetching dashboard details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user, refresh]);

  // Update application status (Employer action)
  const handleUpdateStatus = async (appId, newStatus) => {
    try {
      await api.put(`/applications/${appId}`, { status: newStatus });
      setRefresh(prev => prev + 1);
    } catch (err) {
      console.error('Failed to update status:', err);
      alert('Error updating candidate status.');
    }
  };

  // Submit new job (Employer action)
  const handleCreateJob = async (e) => {
    e.preventDefault();
    if (!newTitle || !newDesc || !newReqs) {
      setFormError('Please fill in Title, Description, and Requirements.');
      return;
    }

    setSubmittingJob(true);
    setFormError('');

    const jobData = {
      title: newTitle,
      category: newCategory,
      location: newLocation,
      type: newType,
      salary: newSalary,
      description: newDesc,
      requirements: newReqs.split('\n').map(r => r.trim()).filter(Boolean),
      benefits: newBenefits.split('\n').map(b => b.trim()).filter(Boolean)
    };

    try {
      await api.post('/jobs', jobData);
      // Clear form
      setNewTitle('');
      setNewDesc('');
      setNewReqs('');
      setNewBenefits('');
      // Navigate back to overview
      setSearchParams(new URLSearchParams());
      setRefresh(prev => prev + 1);
    } catch (err) {
      console.error('Failed to post job:', err);
      setFormError('Failed to create job posting. Please try again.');
    } finally {
      setSubmittingJob(false);
    }
  };

  const statusColors = {
    'Pending': 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30',
    'Interviewing': 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/30',
    'Accepted': 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30',
    'Rejected': 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/30'
  };

  if (loading) {
    return (
      <div className="py-20 flex justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  // ==========================================
  // EMPLOYER: POST A NEW JOB SCREEN
  // ==========================================
  if (user.role === 'employer' && action === 'post') {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-extrabold font-heading text-slate-900 dark:text-white">Post a Job Opening</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Create a job posting and reach qualified candidates immediately.</p>
        </div>

        <form onSubmit={handleCreateJob} className="bg-white dark:bg-slate-800 p-6 md:p-8 rounded-3xl border border-slate-200/50 dark:border-slate-700/80 shadow-sm space-y-6">
          {formError && (
            <p className="text-sm text-rose-600 dark:text-rose-400 font-bold bg-rose-50 dark:bg-rose-950/10 p-3.5 rounded-xl border border-rose-100 dark:border-rose-900/20">
              {formError}
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Job Title */}
            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">Job Title</label>
              <input
                type="text"
                placeholder="Senior Full Stack Developer"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="block w-full border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 px-4 py-2.5 text-sm"
              />
            </div>

            {/* Category */}
            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">Category</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="block w-full border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 px-4 py-2.5 text-sm"
              >
                <option value="Development">Development</option>
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
                <option value="Finance">Finance</option>
                <option value="Management">Management</option>
              </select>
            </div>

            {/* Location */}
            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">Location</label>
              <input
                type="text"
                placeholder="Remote (US) or San Francisco, CA"
                value={newLocation}
                onChange={(e) => setNewLocation(e.target.value)}
                className="block w-full border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 px-4 py-2.5 text-sm"
              />
            </div>

            {/* Job Type */}
            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">Job Type</label>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value)}
                className="block w-full border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 px-4 py-2.5 text-sm"
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>

            {/* Salary Range */}
            <div className="space-y-1.5 md:col-span-2">
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">Salary Range</label>
              <input
                type="text"
                placeholder="$120,000 - $150,000"
                value={newSalary}
                onChange={(e) => setNewSalary(e.target.value)}
                className="block w-full border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 px-4 py-2.5 text-sm"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">Job Description</label>
            <textarea
              rows="5"
              placeholder="Detail the roles and primary responsibilities of this vacancy..."
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              className="block w-full border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 p-4 text-sm resize-none"
            ></textarea>
          </div>

          {/* Requirements (One per line) */}
          <div className="space-y-1.5">
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">Requirements (One per line)</label>
            <textarea
              rows="4"
              placeholder="3+ years React experience&#10;Excellent communication skills&#10;TypeScript knowledge"
              value={newReqs}
              onChange={(e) => setNewReqs(e.target.value)}
              className="block w-full border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 p-4 text-sm resize-none"
            ></textarea>
          </div>

          {/* Benefits (One per line) */}
          <div className="space-y-1.5">
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">Benefits & Perks (One per line)</label>
            <textarea
              rows="4"
              placeholder="Health and Dental insurance&#10;Unlimited PTO&#10;Learning budget"
              value={newBenefits}
              onChange={(e) => setNewBenefits(e.target.value)}
              className="block w-full border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 p-4 text-sm resize-none"
            ></textarea>
          </div>

          {/* Submit */}
          <div className="flex space-x-3 justify-end pt-4 border-t border-slate-100 dark:border-slate-750">
            <button
              type="button"
              onClick={() => setSearchParams(new URLSearchParams())}
              className="py-2.5 px-6 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submittingJob}
              className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-2.5 px-6 rounded-xl shadow-lg transition-colors flex items-center justify-center space-x-2 text-sm"
            >
              {submittingJob ? <LoadingSpinner size="small" color="white" /> : <span>Publish Job</span>}
            </button>
          </div>
        </form>
      </div>
    );
  }

  // ==========================================
  // EMPLOYER: OVERVIEW SCREEN
  // ==========================================
  if (user.role === 'employer') {
    return (
      <div className="space-y-8">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold font-heading text-slate-900 dark:text-white flex items-center gap-2">
              <span>Employer Dashboard</span>
              <Sparkles className="w-5 h-5 text-indigo-500" />
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              Review received job applications and post new vacancies.
            </p>
          </div>
          <button
            onClick={() => setSearchParams({ action: 'post' })}
            className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-2.5 rounded-xl shadow-lg shadow-primary-600/10 transition-colors text-sm"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Post a Job</span>
          </button>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-2xl flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Posted Positions</span>
              <p className="text-3xl font-black text-slate-800 dark:text-white font-heading">{myJobs.length}</p>
            </div>
            <div className="p-3 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 rounded-xl">
              <FileText className="w-6 h-6" />
            </div>
          </div>
          <div className="glass-card p-6 rounded-2xl flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Applicants</span>
              <p className="text-3xl font-black text-slate-800 dark:text-white font-heading">{applications.length}</p>
            </div>
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <Users className="w-6 h-6" />
            </div>
          </div>
          <div className="glass-card p-6 rounded-2xl flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pending Review</span>
              <p className="text-3xl font-black text-slate-800 dark:text-white font-heading">
                {applications.filter(a => a.status === 'Pending').length}
              </p>
            </div>
            <div className="p-3 bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 rounded-xl">
              <Clock className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Applications List */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white font-heading">Received Applications</h2>
          
          {applications.length === 0 ? (
            <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700/80 p-6 space-y-3">
              <Users className="w-10 h-10 text-slate-350 dark:text-slate-500 mx-auto" />
              <h3 className="font-bold text-slate-800 dark:text-white">No applications yet</h3>
              <p className="text-sm text-slate-400 dark:text-slate-500 max-w-xs mx-auto">
                Once candidates submit their resume for your posted jobs, they will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {applications.map((app) => (
                <div key={app.id} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-700/80 shadow-sm space-y-4">
                  {/* Candidate and Job Info */}
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-slate-100 dark:border-slate-750 pb-4">
                    <div className="flex items-center space-x-3.5">
                      <img src={app.candidate?.avatar} alt={app.candidate?.name} className="w-12 h-12 rounded-xl object-cover" />
                      <div>
                        <h3 className="font-bold text-slate-850 dark:text-white text-base">{app.candidate?.name}</h3>
                        <p className="text-xs text-slate-450 dark:text-slate-400 font-semibold">{app.candidate?.email} &bull; {app.candidate?.title}</p>
                        <p className="text-sm font-semibold text-primary-600 dark:text-primary-400 mt-1 flex items-center space-x-1">
                          <span>Applied for:</span>
                          <Link to={`/jobs/${app.job?.id}`} className="hover:underline font-bold inline-flex items-center gap-0.5">
                            {app.job?.title} <ExternalLink className="w-3 h-3" />
                          </Link>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2.5 w-full sm:w-auto">
                      <span className={`text-xs px-2.5 py-1 rounded-full border font-bold ${statusColors[app.status]}`}>
                        {app.status}
                      </span>
                      
                      {/* Action selector */}
                      <select
                        value={app.status}
                        onChange={(e) => handleUpdateStatus(app.id, e.target.value)}
                        className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-1.5 font-bold text-slate-700 dark:text-slate-350 focus:outline-none focus:ring-1 focus:ring-primary-500"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Interviewing">Interviewing</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </div>
                  </div>

                  {/* Notes / Skills */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-650 dark:text-slate-400">
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Cover Letter Notes:</span>
                      <p className="text-xs italic bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                        {app.notes || 'No message provided.'}
                      </p>
                    </div>
                    {app.candidate?.skills && app.candidate.skills.length > 0 && (
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Candidate Skills:</span>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {app.candidate.skills.map(skill => (
                            <span key={skill} className="px-2 py-0.5 text-xs bg-slate-100 dark:bg-slate-700/60 rounded-md font-medium">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ==========================================
  // CANDIDATE: OVERVIEW SCREEN
  // ==========================================
  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="space-y-1.5">
        <h1 className="text-3xl font-extrabold font-heading text-slate-900 dark:text-white flex items-center gap-2">
          <span>Welcome Back, {user.name}</span>
          <span className="text-primary-500 animate-bounce">&bull;</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
          Track your application review status and discover job fits.
        </p>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Applications</span>
            <p className="text-2xl font-black text-slate-800 dark:text-white font-heading">{applications.length}</p>
          </div>
          <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 rounded-xl">
            <FileText className="w-5 h-5" />
          </div>
        </div>
        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Interviewing</span>
            <p className="text-2xl font-black text-slate-800 dark:text-white font-heading">
              {applications.filter(a => a.status === 'Interviewing').length}
            </p>
          </div>
          <div className="p-2.5 bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 rounded-xl">
            <Clock className="w-5 h-5" />
          </div>
        </div>
        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Accepted</span>
            <p className="text-2xl font-black text-slate-800 dark:text-white font-heading">
              {applications.filter(a => a.status === 'Accepted').length}
            </p>
          </div>
          <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-xl">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>
        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Rejected</span>
            <p className="text-2xl font-black text-slate-800 dark:text-white font-heading">
              {applications.filter(a => a.status === 'Rejected').length}
            </p>
          </div>
          <div className="p-2.5 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 rounded-xl">
            <XCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Recent Applications Preview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white font-heading">Recent Applications</h2>
          <Link
            to="/applied-jobs"
            className="text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline flex items-center space-x-1"
          >
            <span>View All Applications</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {applications.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700/80 p-6 space-y-4">
            <FileText className="w-10 h-10 text-slate-350 dark:text-slate-500 mx-auto" />
            <h3 className="font-bold text-slate-850 dark:text-white">You haven't applied to any jobs yet</h3>
            <p className="text-sm text-slate-400 dark:text-slate-500 max-w-xs mx-auto">
              Explore open listings and submit your first application.
            </p>
            <Link
              to="/jobs"
              className="inline-flex bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-colors"
            >
              Search Jobs
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {applications.slice(0, 3).map((app) => (
              <div key={app.id} className="bg-white dark:bg-slate-850 p-5 rounded-2xl border border-slate-200/50 dark:border-slate-700/80 shadow-sm flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div className="flex items-center space-x-3.5">
                  <div className={`w-10 h-10 rounded-xl text-white font-black text-sm flex items-center justify-center ${app.job?.logoBg || 'bg-primary-600'}`}>
                    {app.job?.company?.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 dark:text-white text-base">
                      <Link to={`/jobs/${app.job?.id}`} className="hover:underline">{app.job?.title}</Link>
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">{app.job?.company} &bull; {app.job?.location}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <span className="text-xs text-slate-450 dark:text-slate-500 font-semibold">
                    Applied on: {new Date(app.appliedAt).toLocaleDateString()}
                  </span>
                  <span className={`text-xs px-2.5 py-1 rounded-full border font-bold ${statusColors[app.status]}`}>
                    {app.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

export default Dashboard;
