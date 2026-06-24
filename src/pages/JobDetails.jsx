import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../hooks/useAuth';
import LoadingSpinner from '../components/LoadingSpinner';
import { 
  MapPin, 
  DollarSign, 
  Calendar, 
  Briefcase, 
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Send
} from 'lucide-react';

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Application modal and status states
  const [hasApplied, setHasApplied] = useState(false);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const fetchJobAndApplication = async () => {
      setLoading(true);
      setError('');
      try {
        // Fetch Job Details
        const jobRes = await api.get(`/jobs/${id}`);
        setJob(jobRes.data);

        // If candidate, check if already applied
        if (user && user.role === 'candidate') {
          const appsRes = await api.get('/applications');
          const alreadyApplied = appsRes.data.some(app => app.jobId === id);
          setHasApplied(alreadyApplied);
        }
      } catch (err) {
        console.error('Error fetching job details:', err);
        setError('Failed to fetch job details. It might have been removed or does not exist.');
      } finally {
        setLoading(false);
      }
    };

    fetchJobAndApplication();
  }, [id, user]);

  const handleApplyClick = () => {
    if (!user) {
      // If not logged in, redirect to login
      navigate('/login', { state: { from: { pathname: `/jobs/${id}` } } });
      return;
    }
    setApplyModalOpen(true);
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await api.post('/applications', { jobId: id, notes });
      setHasApplied(true);
      setApplyModalOpen(false);
      setSuccessMsg('Your application has been submitted successfully!');
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit application.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-16 h-16 bg-rose-50 dark:bg-rose-950/20 rounded-full flex items-center justify-center mx-auto text-rose-500">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Job Details Error</h2>
        <p className="text-slate-500 dark:text-slate-400 font-medium">{error || 'Job not found'}</p>
        <Link
          to="/jobs"
          className="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Jobs</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 relative">
      {/* Back to Jobs Link */}
      <Link
        to="/jobs"
        className="inline-flex items-center space-x-2 text-sm font-bold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Jobs list</span>
      </Link>

      {/* Success Notification */}
      {successMsg && (
        <div className="flex items-center space-x-2 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 p-4 rounded-xl text-sm font-bold border border-emerald-100 dark:border-emerald-900/30 shadow-md animate-fade-in-down">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Main Details Card */}
      <div className="bg-white dark:bg-slate-800 p-6 md:p-8 rounded-3xl border border-slate-200/50 dark:border-slate-700/80 shadow-sm space-y-8">
        
        {/* Header Summary */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-100 dark:border-slate-700 pb-8">
          <div className="flex items-center space-x-4">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white font-extrabold text-2xl shadow-inner ${job.logoBg || 'bg-primary-600'}`}>
              {job.company.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold font-heading text-slate-900 dark:text-white leading-tight">
                {job.title}
              </h1>
              <p className="text-base font-bold text-slate-500 dark:text-slate-400 mt-0.5">
                {job.company}
              </p>
            </div>
          </div>

          <div className="w-full md:w-auto">
            {user?.role === 'employer' && user.id === job.employerId ? (
              <div className="bg-slate-50 dark:bg-slate-900 px-5 py-3 rounded-2xl border border-slate-100 dark:border-slate-800 text-center">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Applicants</span>
                <span className="text-lg font-black text-primary-600 dark:text-primary-400">{job.applicantsCount || 0} candidates</span>
              </div>
            ) : hasApplied ? (
              <button
                disabled
                className="w-full md:w-auto flex items-center justify-center space-x-2 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 font-bold px-8 py-3.5 rounded-2xl border border-emerald-200/30 dark:border-emerald-900/30 cursor-not-allowed text-sm"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>Applied</span>
              </button>
            ) : (
              <button
                onClick={handleApplyClick}
                className="w-full md:w-auto bg-primary-600 hover:bg-primary-700 text-white font-bold px-8 py-3.5 rounded-2xl shadow-lg shadow-primary-600/20 hover:shadow-primary-600/30 transform hover:-translate-y-0.5 transition-all duration-200 text-sm"
              >
                {user ? 'Apply Now' : 'Sign in to Apply'}
              </button>
            )}
          </div>
        </div>

        {/* Overview Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-50 dark:bg-slate-900/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/80">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Location</span>
            <div className="flex items-center space-x-1.5 text-sm font-semibold text-slate-700 dark:text-slate-300">
              <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
              <span>{job.location}</span>
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Salary</span>
            <div className="flex items-center space-x-1.5 text-sm font-semibold text-slate-700 dark:text-slate-300">
              <DollarSign className="w-4 h-4 text-slate-400 flex-shrink-0" />
              <span>{job.salary}</span>
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Job Type</span>
            <div className="flex items-center space-x-1.5 text-sm font-semibold text-slate-700 dark:text-slate-300">
              <Briefcase className="w-4 h-4 text-slate-400 flex-shrink-0" />
              <span>{job.type}</span>
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Date Posted</span>
            <div className="flex items-center space-x-1.5 text-sm font-semibold text-slate-700 dark:text-slate-300">
              <Calendar className="w-4 h-4 text-slate-400 flex-shrink-0" />
              <span>{job.postedAt}</span>
            </div>
          </div>
        </div>

        {/* Detailed Info */}
        <div className="space-y-6 text-slate-700 dark:text-slate-300">
          {/* Description */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white font-heading">
              Job Description
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {job.description}
            </p>
          </div>

          {/* Requirements */}
          <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-850">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white font-heading">
              Requirements
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              {job.requirements?.map((req, i) => (
                <li key={i}>{req}</li>
              ))}
            </ul>
          </div>

          {/* Benefits */}
          <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-850">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white font-heading">
              Benefits & Perks
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              {job.benefits?.map((benefit, i) => (
                <li key={i}>{benefit}</li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      {/* Application Notes Modal */}
      {applyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setApplyModalOpen(false)}
          ></div>

          {/* Modal Container */}
          <div className="relative bg-white dark:bg-slate-800 w-full max-w-lg rounded-3xl shadow-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-700 z-10 space-y-6">
            <div className="space-y-2">
              <h3 className="text-xl font-black text-slate-900 dark:text-white font-heading">
                Apply for {job.title}
              </h3>
              <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                at {job.company}
              </p>
            </div>

            <form onSubmit={handleApplySubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                  Application Note / Cover Letter (Optional)
                </label>
                <textarea
                  rows="4"
                  placeholder="Introduce yourself and explain why you are a great fit for this position..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="block w-full border border-slate-200 dark:border-slate-700 rounded-2xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 p-4 text-sm resize-none"
                ></textarea>
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setApplyModalOpen(false)}
                  className="flex-1 py-3 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl shadow-lg transition-colors flex items-center justify-center space-x-2 text-sm"
                >
                  {submitting ? (
                    <LoadingSpinner size="small" color="white" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Application</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobDetails;
