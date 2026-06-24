import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import SearchBar from '../components/SearchBar';
import JobCard from '../components/JobCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { 
  Code, 
  Palette, 
  TrendingUp, 
  Coins, 
  ShieldAlert, 
  Building2, 
  Users2, 
  BriefcaseIcon,
  CheckCircle2
} from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await api.get('/jobs');
        // Get first 3 jobs as featured
        setFeaturedJobs(response.data.slice(0, 3));
      } catch (error) {
        console.error('Error fetching jobs for Home:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const handleSearchSubmit = ({ title, location }) => {
    // Navigate to jobs page with query params
    const queryParams = new URLSearchParams();
    if (title) queryParams.set('title', title);
    if (location) queryParams.set('location', location);
    navigate(`/jobs?${queryParams.toString()}`);
  };

  const categories = [
    { name: 'Development', count: '140+ Jobs', icon: Code, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/30 dark:text-indigo-400' },
    { name: 'Design', count: '80+ Jobs', icon: Palette, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/30 dark:text-rose-400' },
    { name: 'Marketing', count: '45+ Jobs', icon: TrendingUp, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 dark:text-emerald-400' },
    { name: 'Finance', count: '30+ Jobs', icon: Coins, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/30 dark:text-amber-400' },
  ];

  const stats = [
    { value: '12,000+', label: 'Active Jobs', icon: BriefcaseIcon },
    { value: '4,500+', label: 'Companies', icon: Building2 },
    { value: '80,000+', label: 'Candidates', icon: Users2 },
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:py-32 overflow-hidden bg-gradient-to-b from-primary-50/50 via-white to-transparent dark:from-slate-900/20 dark:via-slate-950 dark:to-transparent">
        {/* Subtle decorative mesh gradients */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-300/10 dark:bg-primary-500/5 rounded-full blur-3xl -z-10 animate-pulse"></div>
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-indigo-300/10 dark:bg-indigo-500/5 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="inline-flex items-center space-x-2 bg-primary-50 dark:bg-primary-950/40 border border-primary-200/50 dark:border-primary-900/30 px-3.5 py-1.5 rounded-full text-xs font-semibold text-primary-700 dark:text-primary-400">
            <CheckCircle2 className="w-4 h-4 text-primary-600 dark:text-primary-400" />
            <span>Discover your perfect next career step</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold font-heading text-slate-900 dark:text-white tracking-tight leading-tight max-w-4xl mx-auto">
            Find Your <span className="bg-gradient-to-r from-primary-600 to-indigo-600 dark:from-primary-400 dark:to-indigo-400 bg-clip-text text-transparent">Dream Job</span> at HireHub
          </h1>

          <p className="text-base sm:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium">
            Explore thousands of jobs in developer engineering, UI/UX design, product management, and marketing. We make applying effortless.
          </p>

          <div className="pt-4 max-w-3xl mx-auto">
            <SearchBar onSearch={handleSearchSubmit} />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="glass-card hover:border-slate-300/40 p-6 rounded-2xl flex items-center space-x-4 transition-all duration-300">
                <div className="p-3.5 bg-primary-50 dark:bg-primary-950/20 text-primary-600 dark:text-primary-400 rounded-2xl">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-slate-800 dark:text-white font-heading">{stat.value}</p>
                  <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Popular Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white font-heading">
            Popular Job Categories
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Browse careers categorized by industries to find matching fields.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <Link
                key={i}
                to={`/jobs?category=${cat.name}`}
                className="glass-card hover:border-primary-500/20 dark:hover:border-primary-500/20 p-6 rounded-2xl flex flex-col items-center text-center space-y-4 hover:shadow-lg hover:shadow-primary-500/5 group transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className={`p-4 rounded-2xl group-hover:scale-105 transition-transform duration-300 ${cat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-slate-800 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-1">{cat.count}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div className="space-y-3">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white font-heading">
              Featured Job Openings
            </h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl">
              Apply to verified, hand-picked developer and design vacancies with high conversion rates.
            </p>
          </div>
          <Link
            to="/jobs"
            className="inline-flex items-center space-x-1 text-sm font-bold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
          >
            <span>Browse All Openings</span>
            <span>&rarr;</span>
          </Link>
        </div>

        {loading ? (
          <div className="py-12">
            <LoadingSpinner />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredJobs.map((job) => (
              <div key={job.id}>
                <JobCard job={job} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* CTA Employer Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden bg-gradient-to-r from-primary-600 to-indigo-700 rounded-3xl p-8 md:p-16 text-white text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -z-10"></div>
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-extrabold font-heading">
              Recruiting developers or designers?
            </h2>
            <p className="text-primary-100 text-sm md:text-base font-medium">
              Advertise your jobs to over 100,000+ active candidates. Post your first opening for free and start receiving applications.
            </p>
          </div>
          <Link
            to="/register?role=employer"
            className="bg-white hover:bg-slate-50 text-primary-600 font-bold px-8 py-4 rounded-2xl shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 flex-shrink-0"
          >
            Post a Job Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
