import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

const SearchBar = ({ onSearch, initialTitle = '', initialLocation = '' }) => {
  const [title, setTitle] = useState(initialTitle);
  const [location, setLocation] = useState(initialLocation);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ title, location });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-4xl mx-auto bg-white dark:bg-slate-800 p-2 sm:p-3 rounded-2xl sm:rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-slate-950/30 border border-slate-100 dark:border-slate-700/80 flex flex-col md:flex-row gap-2 md:gap-0 items-stretch md:items-center"
    >
      {/* Title Search Input */}
      <div className="flex-grow flex items-center px-4 py-2 border-b md:border-b-0 md:border-r border-slate-100 dark:border-slate-700">
        <Search className="w-5 h-5 text-slate-400 mr-3 flex-shrink-0" />
        <input
          type="text"
          placeholder="Job title, keywords, or company..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-transparent border-0 focus:outline-none focus:ring-0 text-slate-800 dark:text-slate-100 placeholder-slate-400 text-sm sm:text-base"
        />
      </div>

      {/* Location Search Input */}
      <div className="flex-grow flex items-center px-4 py-2">
        <MapPin className="w-5 h-5 text-slate-400 mr-3 flex-shrink-0" />
        <input
          type="text"
          placeholder="City, state, or remote..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full bg-transparent border-0 focus:outline-none focus:ring-0 text-slate-800 dark:text-slate-100 placeholder-slate-400 text-sm sm:text-base"
        />
      </div>

      {/* Search Button */}
      <button
        type="submit"
        className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-8 rounded-xl sm:rounded-2xl transition-all duration-200 shadow-lg shadow-primary-600/20 hover:shadow-primary-600/30 flex items-center justify-center space-x-2 flex-shrink-0"
      >
        <Search className="w-4 h-4" />
        <span>Search Jobs</span>
      </button>
    </form>
  );
};

export default SearchBar;
