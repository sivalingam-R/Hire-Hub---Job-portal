import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../hooks/useAuth';
import LoadingSpinner from '../components/LoadingSpinner';
import { FileText, MapPin, DollarSign, Calendar, Clock, ChevronRight, AlertTriangle } from 'lucide-react';

const AppliedJobs = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchApplications = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await api.get('/applications');
        setApplications(response.data);
      } catch (err) {
        console.error('Error fetching applications:', err);
        setError('Failed to load your applications history.');
      } finally {
        setLoading(false);
      }
    };

    if (user && user.role === 'candidate') {
      fetchApplications();
    } else {
      setLoading(false);
    }
  }, [user]);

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

  // If employer tries to access
  if (user?.role !== 'candidate') {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-4">
        <div className="w-16 h-16 bg-amber-50 dark:bg-amber-950/20 rounded-full flex items-center justify-center mx-auto text-amber-500">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Candidate Area Only</h2>
        <p className="text-slate-500 dark:text-slate-400 font-medium">
          As an employer, you do not apply to positions. Please check your Dashboard to review incoming applications.
        </p>
        <Link
          to="/dashboard"
          className="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition-colors text-sm"
        >
          <span>Go to Dashboard</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold font-heading text-slate-900 dark:text-white">
          Application History
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
          Review details, dates, and current interview status for all positions you have applied to.
        </p>
      </div>

      {error && (
        <div className="text-center py-10 bg-rose-50 dark:bg-rose-950/10 border border-rose-100 dark:border-rose-900/20 rounded-2xl text-rose-600 dark:text-rose-400 p-4">
          {error}
        </div>
      )}

      {applications.length === 0 ? (
        <div className="text-center py-24 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700/80 p-8 space-y-4">
          <div className="w-16 h-16 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto text-slate-400">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-850 dark:text-white">No Submitted Applications</h3>
          <p className="text-sm text-slate-400 dark:text-slate-500 max-w-sm mx-auto">
            You haven't applied to any job listings yet. Start searching jobs now to find matching career opportunities!
          </p>
          <Link
            to="/jobs"
            className="inline-flex bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-3 rounded-xl shadow-lg transition-all duration-200 text-sm"
          >
            Find Jobs
          </Link>
        </div>
      ) : (
        /* Applications List Table/List */
        <div className="space-y-4">
          {applications.map((app) => (
            <div
              key={app.id}
              className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-700/80 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 group hover:border-primary-500/25 transition-all duration-200"
            >
              <div className="flex items-start space-x-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-extrabold text-lg shadow-inner flex-shrink-0 ${app.job?.logoBg || 'bg-primary-600'}`}>
                  {app.job?.company?.charAt(0)}
                </div>
                <div className="space-y-1">
                  <h3 className="font-heading font-bold text-lg text-slate-850 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {app.job?.title}
                  </h3>
                  <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                    {app.job?.company}
                  </p>

                  <div className="flex flex-wrap items-center gap-y-1 gap-x-4 pt-1.5 text-xs text-slate-400 dark:text-slate-500 font-semibold">
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{app.job?.location}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <DollarSign className="w-3.5 h-3.5" />
                      <span>{app.job?.salary}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Applied: {new Date(app.appliedAt).toLocaleDateString()}</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between w-full md:w-auto gap-4 border-t border-slate-50 dark:border-slate-750 md:border-0 pt-4 md:pt-0">
                <span className={`text-xs px-3 py-1 rounded-full border font-extrabold ${statusColors[app.status]}`}>
                  {app.status}
                </span>
                
                <Link
                  to={`/jobs/${app.jobId}`}
                  className="text-xs font-bold text-primary-600 dark:text-primary-400 hover:text-primary-750 inline-flex items-center gap-1"
                >
                  <span>View Details</span>
                  <ChevronRight className="w-4.5 h-4.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AppliedJobs;
