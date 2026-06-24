import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import JobCard from '../components/JobCard';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import { Filter, RotateCcw, LayoutGrid } from 'lucide-react';

const Jobs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Local filter states synchronizing with URL search parameters
  const [selectedType, setSelectedType] = useState(searchParams.get('type') || 'All');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  
  const searchTitle = searchParams.get('title') || '';
  const searchLocation = searchParams.get('location') || '';

  // Synchronize local states when URL changes
  useEffect(() => {
    setSelectedType(searchParams.get('type') || 'All');
    setSelectedCategory(searchParams.get('category') || 'All');
  }, [searchParams]);

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await api.get('/jobs', { params: searchParams });
        setJobs(response.data);
      } catch (err) {
        console.error('Error fetching jobs:', err);
        setError('Failed to fetch jobs. Please try refreshing.');
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [searchParams]);

  const handleSearch = ({ title, location }) => {
    const newParams = new URLSearchParams(searchParams);
    if (title) newParams.set('title', title);
    else newParams.delete('title');

    if (location) newParams.set('location', location);
    else newParams.delete('location');

    setSearchParams(newParams);
  };

  const handleTypeChange = (type) => {
    const newParams = new URLSearchParams(searchParams);
    if (type && type !== 'All') newParams.set('type', type);
    else newParams.delete('type');
    setSearchParams(newParams);
  };

  const handleCategoryChange = (category) => {
    const newParams = new URLSearchParams(searchParams);
    if (category && category !== 'All') newParams.set('category', category);
    else newParams.delete('category');
    setSearchParams(newParams);
  };

  const handleResetFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const jobTypes = ['All', 'Full-time', 'Part-time', 'Contract', 'Remote', 'Hybrid'];
  const categories = ['All', 'Development', 'Design', 'Marketing', 'Finance', 'Management'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Search Bar */}
      <div className="bg-gradient-to-r from-primary-600/5 to-indigo-600/5 dark:from-primary-950/20 dark:to-indigo-950/20 p-6 md:p-10 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-4">
        <div className="text-center space-y-2 max-w-xl mx-auto mb-6">
          <h1 className="text-3xl font-extrabold font-heading text-slate-800 dark:text-white">
            Search Open Positions
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            Filter through our catalog of tech roles to land your next interview.
          </p>
        </div>
        <SearchBar 
          onSearch={handleSearch} 
          initialTitle={searchTitle} 
          initialLocation={searchLocation} 
        />
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Filters Sidebar */}
        <aside className="w-full lg:w-64 flex-shrink-0 space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-700/80 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-4">
              <span className="flex items-center space-x-2 font-bold text-slate-800 dark:text-white">
                <Filter className="w-4 h-4 text-primary-500" />
                <span>Filters</span>
              </span>
              <button
                onClick={handleResetFilters}
                className="text-xs font-bold text-slate-400 dark:text-slate-500 hover:text-primary-600 dark:hover:text-primary-400 flex items-center space-x-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {/* Job Type Filter */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">Job Type</h3>
              <div className="space-y-2">
                {jobTypes.map((type) => (
                  <label key={type} className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400 cursor-pointer">
                    <input
                      type="radio"
                      name="jobType"
                      checked={selectedType === type}
                      onChange={() => handleTypeChange(type)}
                      className="rounded border-slate-300 text-primary-600 focus:ring-primary-500/20"
                    />
                    <span className={selectedType === type ? 'font-bold text-primary-600 dark:text-primary-400' : ''}>
                      {type}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-700">
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">Category</h3>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <label key={cat} className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400 cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === cat}
                      onChange={() => handleCategoryChange(cat)}
                      className="rounded border-slate-300 text-primary-600 focus:ring-primary-500/20"
                    />
                    <span className={selectedCategory === cat ? 'font-bold text-primary-600 dark:text-primary-400' : ''}>
                      {cat}
                    </span>
                  </label>
                ))}
              </div>
            </div>

          </div>
        </aside>

        {/* Jobs List Grid */}
        <div className="flex-grow space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
              Showing <span className="font-bold text-slate-800 dark:text-white">{jobs.length}</span> results
            </p>
            <div className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-400">
              <LayoutGrid className="w-4 h-4" />
            </div>
          </div>

          {loading ? (
            <div className="py-24">
              <LoadingSpinner />
            </div>
          ) : error ? (
            <div className="text-center py-20 bg-rose-50 dark:bg-rose-950/10 border border-rose-100 dark:border-rose-900/20 rounded-2xl p-6 text-rose-600 dark:text-rose-400">
              {error}
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-24 bg-white dark:bg-slate-850 dark:bg-slate-800/40 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 p-8 space-y-4">
              <div className="w-16 h-16 bg-slate-50 dark:bg-slate-850 rounded-full flex items-center justify-center mx-auto text-slate-400 dark:text-slate-600">
                <Filter className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">No Jobs Found</h3>
              <p className="text-sm text-slate-400 dark:text-slate-500 max-w-sm mx-auto font-medium">
                We couldn't find any job matches. Try updating your filters or searching different keywords.
              </p>
              <button
                onClick={handleResetFilters}
                className="bg-primary-50 hover:bg-primary-100 dark:bg-primary-950/20 dark:hover:bg-primary-950/30 text-primary-600 dark:text-primary-400 font-bold px-5 py-2.5 rounded-xl transition-colors text-sm"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {jobs.map((job) => (
                <div key={job.id}>
                  <JobCard job={job} />
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Jobs;
