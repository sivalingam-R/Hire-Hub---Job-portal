import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import LoadingSpinner from '../components/LoadingSpinner';
import { User, Mail, MapPin, Briefcase, FileText, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [title, setTitle] = useState(user?.title || '');
  const [location, setLocation] = useState(user?.location || '');
  const [bio, setBio] = useState(user?.bio || '');
  
  // Role specific states
  const [skills, setSkills] = useState(user?.skills?.join(', ') || '');
  const [companyName, setCompanyName] = useState(user?.companyName || '');
  const [website, setWebsite] = useState(user?.website || '');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const profileData = {
      name,
      title,
      location,
      bio,
    };

    if (user?.role === 'candidate') {
      profileData.skills = skills.split(',').map(s => s.trim()).filter(Boolean);
    } else {
      profileData.companyName = companyName;
      profileData.website = website;
    }

    try {
      await updateProfile(profileData);
      setSuccess('Profile updated successfully!');
      setIsEditing(false);
      setTimeout(() => setSuccess(''), 4000);
    } catch (err) {
      setError(err || 'Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold font-heading text-slate-900 dark:text-white">
            My Profile
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            Manage your personal settings, bio, and resume details.
          </p>
        </div>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-2.5 rounded-xl shadow-lg transition-colors text-sm"
          >
            Edit Profile
          </button>
        )}
      </div>

      {/* Success/Error Alerts */}
      {success && (
        <div className="flex items-center space-x-2 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 p-4 rounded-xl text-sm font-bold border border-emerald-100 dark:border-emerald-900/30">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <span>{success}</span>
        </div>
      )}
      {error && (
        <div className="flex items-center space-x-2 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 p-4 rounded-xl text-sm font-bold border border-rose-100 dark:border-rose-900/30">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Main Profile Info Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Side: Avatar Card */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200/50 dark:border-slate-700/80 shadow-sm text-center space-y-4">
          <div className="relative w-28 h-28 mx-auto">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-full h-full rounded-2xl object-cover ring-4 ring-primary-500/10"
            />
            <span className="absolute bottom-0 right-0 p-1.5 bg-primary-600 rounded-lg text-white border-2 border-white dark:border-slate-800">
              <Sparkles className="w-3.5 h-3.5" />
            </span>
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-800 dark:text-white font-heading">{user.name}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold">{user.title || 'User'}</p>
          </div>
          <span className="inline-block px-3 py-1 text-xs font-bold bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 border border-primary-200/20 dark:border-primary-900/20 rounded-full uppercase tracking-wider">
            {user.role}
          </span>
        </div>

        {/* Right Side: Detailed Details Form/Card */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 md:p-8 rounded-3xl border border-slate-200/50 dark:border-slate-700/80 shadow-sm">
          {isEditing ? (
            /* EDIT PROFILE FORM */
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                    Full Name / Title
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="block w-full border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 px-4 py-2.5 text-sm"
                  />
                </div>

                {/* Professional Title */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                    Professional Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="block w-full border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 px-4 py-2.5 text-sm"
                  />
                </div>

                {/* Location */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                    Location
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="block w-full border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 px-4 py-2.5 text-sm"
                  />
                </div>

                {/* Role Specifics */}
                {user.role === 'candidate' ? (
                  <div className="space-y-1.5">
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                      Skills (Comma separated)
                    </label>
                    <input
                      type="text"
                      placeholder="React, TypeScript, CSS"
                      value={skills}
                      onChange={(e) => setSkills(e.target.value)}
                      className="block w-full border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 px-4 py-2.5 text-sm"
                    />
                  </div>
                ) : (
                  <>
                    <div className="space-y-1.5">
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="block w-full border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 px-4 py-2.5 text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                        Company Website
                      </label>
                      <input
                        type="url"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        className="block w-full border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 px-4 py-2.5 text-sm"
                      />
                    </div>
                  </>
                )}
              </div>

              {/* Bio */}
              <div className="space-y-1.5">
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                  Biography
                </label>
                <textarea
                  rows="4"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="block w-full border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 p-4 text-sm resize-none"
                ></textarea>
              </div>

              {/* Form buttons */}
              <div className="flex space-x-3 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="py-2.5 px-6 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-2.5 px-6 rounded-xl shadow-lg transition-colors flex items-center justify-center space-x-2 text-sm"
                >
                  {loading ? <LoadingSpinner size="small" color="white" /> : <span>Save Changes</span>}
                </button>
              </div>
            </form>
          ) : (
            /* VIEW PROFILE DETAILS */
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-4 border-b border-slate-100 dark:border-slate-700 pb-6">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Address</span>
                  <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300 font-semibold text-sm">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <span>{user.email}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Location</span>
                  <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300 font-semibold text-sm">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span>{user.location || 'Not Specified'}</span>
                  </div>
                </div>

                {user.role === 'candidate' ? (
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Resume</span>
                    <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300 font-semibold text-sm">
                      <FileText className="w-4 h-4 text-slate-400" />
                      <span>{user.resume || 'No Resume Uploaded'}</span>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Company</span>
                      <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300 font-semibold text-sm">
                        <Briefcase className="w-4 h-4 text-slate-400" />
                        <span>{user.companyName || 'Not Specified'}</span>
                      </div>
                    </div>
                    {user.website && (
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Company Website</span>
                        <div className="flex items-center space-x-2 text-sm">
                          <a
                            href={user.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary-600 dark:text-primary-400 font-bold hover:underline"
                          >
                            {user.website}
                          </a>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Bio details */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Biography</span>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  {user.bio || 'Add a bio to tell companies / applicants about yourself.'}
                </p>
              </div>

              {/* Skills section if candidate */}
              {user.role === 'candidate' && user.skills && user.skills.length > 0 && (
                <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-700">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Professional Skills</span>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {user.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3.5 py-1 text-xs font-semibold bg-slate-100 dark:bg-slate-750 text-slate-650 dark:text-slate-300 border border-slate-200/40 dark:border-slate-700/40 rounded-xl"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
