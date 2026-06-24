import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <h1 className="text-9xl font-extrabold text-indigo-600 dark:text-indigo-400 tracking-widest">404</h1>
      <div className="bg-white dark:bg-gray-800 px-2 text-sm rounded rotate-12 absolute border border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 font-medium">
        Page Not Found
      </div>
      <button className="mt-8">
        <Link
          to="/"
          className="relative inline-block text-sm font-medium text-indigo-600 dark:text-indigo-400 group active:text-indigo-500 focus:outline-none focus:ring"
        >
          <span className="absolute inset-0 transition-transform translate-x-0.5 translate-y-0.5 bg-indigo-600 dark:bg-indigo-400 group-hover:translate-y-0 group-hover:translate-x-0"></span>
          <span className="relative block px-8 py-3 bg-white dark:bg-gray-900 border border-current">
            Go Home
          </span>
        </Link>
      </button>
    </div>
  );
};

export default NotFound;
