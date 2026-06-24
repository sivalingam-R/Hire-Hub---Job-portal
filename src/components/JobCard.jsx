import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, MapPin, DollarSign, Calendar, ArrowRight } from 'lucide-react';

const JobCard = ({ job }) => {
  const {
    id,
    title,
    company,
    logoBg = 'bg-primary-600',
    location,
    type,
    category,
    salary,
    postedAt,
    applicantsCount = 0
  } = job;

  // Badge styling for different job types
  const typeColors = {
    'Full-time': 'bg-emerald-50 text-emerald-700 border-emerald-200/50 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30',
    'Part-time': 'bg-blue-50 text-blue-700 border-blue-200/50 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/30',
    'Contract': 'bg-amber-50 text-amber-700 border-amber-200/50 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30',
    'Remote': 'bg-purple-50 text-purple-700 border-purple-200/50 dark:bg-purple-950/20 dark:text-purple-400 dark:border-purple-900/30',
    'Hybrid': 'bg-indigo-50 text-indigo-700 border-indigo-200/50 dark:bg-indigo-950/20 dark:text-indigo-400 dark:border-indigo-900/30',
  };

  const defaultTypeColor = 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';

  return (
    <div className="glass-card hover:border-primary-500/30 dark:hover:border-primary-500/40 rounded-2xl p-6 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-500/5 flex flex-col justify-between h-full group">
      <div>
        {/* Header (Company Logo Placeholder & Title) */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3.5">
            {/* Mock Company Logo */}
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-inner ${logoBg}`}>
              {company.charAt(0)}
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-slate-800 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                {title}
              </h3>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                {company}
              </p>
            </div>
          </div>
          <span className={`text-xs px-2.5 py-1 rounded-full border font-semibold ${typeColors[type] || defaultTypeColor}`}>
            {type}
          </span>
        </div>

        {/* Metadata Details */}
        <div className="grid grid-cols-2 gap-y-3 gap-x-2 my-5 text-sm text-slate-600 dark:text-slate-400">
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-slate-400" />
            <span className="truncate">{location}</span>
          </div>
          <div className="flex items-center space-x-2">
            <DollarSign className="w-4 h-4 text-slate-400" />
            <span>{salary}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Briefcase className="w-4 h-4 text-slate-400" />
            <span>{category}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span>{postedAt}</span>
          </div>
        </div>
      </div>

      {/* Footer / Link */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between mt-auto">
        <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">
          {applicantsCount > 0 ? `${applicantsCount} applicants` : 'Be the first to apply'}
        </span>
        <Link
          to={`/jobs/${id}`}
          className="flex items-center space-x-1.5 text-sm font-bold text-primary-600 dark:text-primary-400 group-hover:text-primary-700 dark:group-hover:text-primary-300 transition-colors"
        >
          <span>View Details</span>
          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
};

export default JobCard;
