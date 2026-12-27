import React, { useState, useEffect, useRef } from 'react';
import CustomSelect from './CustomSelect';
import { useAuth } from '../context/AuthContext';

export default function AccountPage({ onBackToHome, onBackToChatbot, onOpenLogin }) {
  const { user, token, updateProfile, changePassword, logout } = useAuth();

  const [profile, setProfile] = useState({
    fullName: user?.full_name || 'Alex Johnson',
    email: user?.email || 'student@university.edu',
    university: user?.university || 'Stanford University',
    major: user?.study_subject || 'Computer Science & AI',
    yearOfStudy: user?.year_of_study || "Graduation (Bachelor's Degree)",
    learningStyle: user?.learning_style || 'Socratic Guided Questions',
    preferredLanguage: user?.preferred_language || 'English',
    bio: user?.bio || 'Aspiring AI researcher focused on deep learning, operating systems, and automated reasoning.',
    avatarUrl: user?.avatar_url || '/assets/a1.png',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ text: '', type: 'success' });
  const [isSaving, setIsSaving] = useState(false);
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const fileInputRef = useRef(null);

  // Sync state if user changes
  useEffect(() => {
    if (user) {
      setProfile({
        fullName: user.full_name || '',
        email: user.email || '',
        university: user.university || '',
        major: user.study_subject || '',
        yearOfStudy: user.year_of_study || "Graduation (Bachelor's Degree)",
        learningStyle: user.learning_style || 'Socratic Guided Questions',
        preferredLanguage: user.preferred_language || 'English',
        bio: user.bio || '',
        avatarUrl: user.avatar_url || '/assets/a1.png',
      });
    }
  }, [user]);

  const presetAvatars = [
    { id: 'a1', url: '/assets/a1.png', name: 'Avatar 1' },
    { id: 'a2', url: '/assets/a2.png', name: 'Avatar 2' },
    { id: 'a3', url: '/assets/a3.png', name: 'Avatar 3' },
    { id: 'a4', url: '/assets/a4.png', name: 'Avatar 4' },
    { id: 'a5', url: '/assets/a5.png', name: 'Avatar 5' },
    { id: 'a6', url: '/assets/a6.png', name: 'Avatar 6' },
  ];

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handleCustomImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setProfile((prev) => ({ ...prev, avatarUrl: reader.result }));
        setIsAvatarModalOpen(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setStatusMessage({ text: '', type: 'success' });

    if (!token) {
      setStatusMessage({ 
        text: 'You are currently browsing as a guest. Please sign in or create an account to save and sync your profile.', 
        type: 'error' 
      });
      setIsSaving(false);
      return;
    }

    // 1. Update Profile
    const updateRes = await updateProfile({
      full_name: profile.fullName,
      email: profile.email,
      university: profile.university,
      study_subject: profile.major,
      year_of_study: profile.yearOfStudy,
      learning_style: profile.learningStyle,
      preferred_language: profile.preferredLanguage,
      bio: profile.bio,
      avatar_url: profile.avatarUrl,
    });

    if (!updateRes.success) {
      setStatusMessage({ text: updateRes.error || 'Failed to save profile changes.', type: 'error' });
      setIsSaving(false);
      return;
    }

    // 2. Handle Password Change if filled
    if (passwordData.newPassword || passwordData.currentPassword) {
      if (!passwordData.currentPassword) {
        setStatusMessage({ text: 'Please enter your current password to set a new password.', type: 'error' });
        setIsSaving(false);
        return;
      }
      if (passwordData.newPassword !== passwordData.confirmPassword) {
        setStatusMessage({ text: 'New passwords do not match!', type: 'error' });
        setIsSaving(false);
        return;
      }
      if (passwordData.newPassword.length < 6) {
        setStatusMessage({ text: 'New password must be at least 6 characters.', type: 'error' });
        setIsSaving(false);
        return;
      }

      const pwdRes = await changePassword(passwordData.currentPassword, passwordData.newPassword);
      if (!pwdRes.success) {
        setStatusMessage({ text: pwdRes.error || 'Failed to update password.', type: 'error' });
        setIsSaving(false);
        return;
      }

      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    }

    setIsSaving(false);
    setSavedSuccess(true);
    setStatusMessage({ text: 'Your profile and settings have been saved and synced to the database!', type: 'success' });
    setTimeout(() => {
      setSavedSuccess(false);
    }, 5000);
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out of SAGE?')) {
      logout();
      onBackToHome();
    }
  };

  const yearOptions = [
    'Primary (Classes 1 - 8)',
    'Secondary (Classes 9 - 10)',
    'Higher Secondary (Classes 11 - 12)',
    "Graduation (Bachelor's Degree)",
    "Post Graduation (Master's Degree)",
    'PhD / Doctorate Research',
  ];

  const styleOptions = [
    'Socratic Guided Questions',
    'Direct Summaries & Diagrams',
    'Voice & Audio Interactive',
    'Adaptive Mock Exams',
  ];

  const languageOptions = [
    'English',
    'German',
    'Spanish',
    'French',
    'Hindi',
    'Mandarin',
  ];

  return (
    <div className="min-h-screen bg-[#F6E3CE] text-[#263238] flex flex-col justify-between relative overflow-hidden font-body selection:bg-[#f9d371]">
      {/* Background Paper Grain Noise Filter */}
      <div className="noise-overlay opacity-20 pointer-events-none" />

      {/* 1. Top Header Bar */}
      <header className="relative z-20 px-4 sm:px-6 py-4 flex items-center justify-between border-b-3 border-[#263238] bg-[#FAF5EB] shadow-xs">
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onBackToChatbot || onBackToHome}
            className="flex items-center gap-2 bg-[#ecebd9] border-2 border-[#263238] shadow-[2px_2px_0px_#263238] px-3.5 py-1.5 rounded-xl font-poppins font-extrabold text-xs sm:text-sm text-[#263238] hover:bg-[#dedcc4] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
          >
            ← Back to Chatbot
          </button>
          <button
            onClick={onBackToHome}
            className="hidden sm:flex items-center gap-2 bg-[#ecebd9] border-2 border-[#263238] shadow-[2px_2px_0px_#263238] px-3.5 py-1.5 rounded-xl font-poppins font-extrabold text-xs sm:text-sm text-[#263238] hover:bg-[#dedcc4] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
          >
            Home
          </button>
          <div className="flex items-center gap-2 pl-1 sm:pl-2">
            <img src="/assets/logo.png" alt="Sage Logo" className="w-7 h-7 sm:w-8 sm:h-8 object-contain" />
            <span className="font-roadrage text-xl sm:text-2xl text-[#263238] tracking-wide">ACCOUNT SETTINGS</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <button
              onClick={handleLogout}
              className="bg-[#F7695F] text-white font-poppins text-xs font-black px-3.5 py-1.5 rounded-xl border-2 border-[#263238] shadow-[2px_2px_0px_#263238] hover:bg-[#e2574d] hover:translate-y-0.5 hover:shadow-[1px_1px_0px_#263238] transition-all cursor-pointer"
            >
              Log Out
            </button>
          ) : (
            <button
              onClick={onOpenLogin}
              className="bg-[#F7695F] text-white font-poppins text-xs font-black px-3.5 py-1.5 rounded-xl border-2 border-[#263238] shadow-[2px_2px_0px_#263238] hover:bg-[#e2574d] hover:translate-y-0.5 hover:shadow-[1px_1px_0px_#263238] transition-all cursor-pointer"
            >
              Log In / Sign Up
            </button>
          )}
        </div>
      </header>

      {/* 2. Main Account Workspace Body */}
      <main className="relative z-10 flex-1 max-w-4xl w-full mx-auto px-4 py-6 sm:py-8 overflow-y-auto space-y-6 sm:space-y-8">
        
        {/* Status Notification Banner */}
        {statusMessage.text && (
          <div
            className={`${
              statusMessage.type === 'error' ? 'bg-[#F7695F]' : 'bg-[#78A88A]'
            } text-white border-3 border-[#263238] shadow-[4px_4px_0px_#263238] rounded-2xl p-4 flex items-center justify-between animate-fade-in relative overflow-hidden`}
          >
            <div className="button-noise-overlay opacity-30 pointer-events-none" />
            <div className="flex items-center gap-3 relative z-10">
              <div className="w-8 h-8 rounded-full bg-white text-[#263238] font-black text-sm flex items-center justify-center border border-[#263238]">
                {statusMessage.type === 'error' ? '✕' : '✓'}
              </div>
              <span className="font-poppins font-black text-sm sm:text-base">
                {statusMessage.text}
              </span>
            </div>
            <button
              onClick={() => setStatusMessage({ text: '', type: 'success' })}
              className="text-white font-bold hover:scale-110 cursor-pointer relative z-10 ml-2"
            >
              ✕
            </button>
          </div>
        )}

        {/* Profile Card Header */}
        <div className="bg-[#FAF5EB] border-3 border-[#263238] shadow-[8px_8px_0px_#263238] rounded-[28px] p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 relative overflow-hidden">
          <div className="button-noise-overlay opacity-25 pointer-events-none" />
          
          {/* Avatar Container with 0 padding & Full Cover Image */}
          <div className="relative shrink-0 z-10">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#B8A6D9] border-3 border-[#263238] shadow-[4px_4px_0px_#263238] p-0 overflow-hidden flex items-center justify-center">
              <img src={profile.avatarUrl} alt="Profile Mascot Avatar" className="w-full h-full object-cover" />
            </div>

            {/* Edit Avatar Trigger Button */}
            <button
              type="button"
              onClick={() => setIsAvatarModalOpen(true)}
              className="absolute -bottom-2 -right-2 bg-[#F7695F] text-white border-2 border-[#263238] shadow-[2px_2px_0px_#263238] rounded-full p-2 hover:scale-110 active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer z-20"
              title="Edit Profile Picture"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>

          <div className="text-center sm:text-left space-y-2 relative z-10">
            <h1 className="font-roadrage text-4xl sm:text-5xl text-[#263238] leading-none tracking-wide">
              {profile.fullName || 'User Profile'}
            </h1>
            <p className="font-poppins text-sm font-bold text-[#5F6B6D]">
              {profile.major ? profile.major : 'Academic Student'} {profile.university ? `• ${profile.university}` : ''}
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
              <span className="bg-[#E8B84A] text-[#263238] font-poppins text-xs font-black px-3 py-1 rounded-full border border-[#263238] shadow-[2px_2px_0px_#263238]">
                {profile.yearOfStudy}
              </span>
              <span className="bg-[#437067] text-white font-poppins text-xs font-black px-3 py-1 rounded-full border border-[#263238] shadow-[2px_2px_0px_#263238]">
                {user ? 'Verified SAGE Account' : 'Guest Account'}
              </span>
            </div>
          </div>
        </div>

        {/* Profile Settings Form */}
        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
          
          {/* Section 1: Personal Details */}
          <div className="bg-[#FAF5EB] border-3 border-[#263238] shadow-[8px_8px_0px_#263238] rounded-[28px] p-5 sm:p-8 space-y-6 relative overflow-hidden">
            <div className="button-noise-overlay opacity-25 pointer-events-none" />
            
            <div className="border-b-2 border-[#263238]/20 pb-3 relative z-10">
              <h3 className="font-roadrage text-3xl text-[#263238] tracking-wide">
                Personal Details
              </h3>
              <p className="font-poppins text-xs font-semibold text-[#5F6B6D]">
                Manage your name, email, and university profile.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
              <div>
                <label className="block font-poppins text-xs font-extrabold text-[#263238] uppercase mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={profile.fullName}
                  onChange={handleProfileChange}
                  required
                  className="w-full px-4 py-3 bg-white border-3 border-[#263238] rounded-[16px] font-poppins font-semibold text-sm text-[#263238] focus:outline-none focus:ring-2 focus:ring-[#437067] shadow-[3px_3px_0px_#263238]"
                />
              </div>

              <div>
                <label className="block font-poppins text-xs font-extrabold text-[#263238] uppercase mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleProfileChange}
                  required
                  className="w-full px-4 py-3 bg-white border-3 border-[#263238] rounded-[16px] font-poppins font-semibold text-sm text-[#263238] focus:outline-none focus:ring-2 focus:ring-[#437067] shadow-[3px_3px_0px_#263238]"
                />
              </div>

              <div>
                <label className="block font-poppins text-xs font-extrabold text-[#263238] uppercase mb-1.5">
                  University / Institution
                </label>
                <input
                  type="text"
                  name="university"
                  value={profile.university}
                  onChange={handleProfileChange}
                  placeholder="e.g. Stanford University"
                  className="w-full px-4 py-3 bg-white border-3 border-[#263238] rounded-[16px] font-poppins font-semibold text-sm text-[#263238] focus:outline-none focus:ring-2 focus:ring-[#437067] shadow-[3px_3px_0px_#263238]"
                />
              </div>

              <div>
                <label className="block font-poppins text-xs font-extrabold text-[#263238] uppercase mb-1.5">
                  Major / Academic Focus
                </label>
                <input
                  type="text"
                  name="major"
                  value={profile.major}
                  onChange={handleProfileChange}
                  placeholder="e.g. Computer Science & AI"
                  className="w-full px-4 py-3 bg-white border-3 border-[#263238] rounded-[16px] font-poppins font-semibold text-sm text-[#263238] focus:outline-none focus:ring-2 focus:ring-[#437067] shadow-[3px_3px_0px_#263238]"
                />
              </div>

              {/* Custom Neubrutalist Dropdown: Education Level */}
              <CustomSelect
                label="Education Level / Standard"
                name="yearOfStudy"
                value={profile.yearOfStudy}
                options={yearOptions}
                onChange={handleProfileChange}
              />

              <div className="sm:col-span-2">
                <label className="block font-poppins text-xs font-extrabold text-[#263238] uppercase mb-1.5">
                  Academic Bio / Notes
                </label>
                <textarea
                  name="bio"
                  rows="3"
                  value={profile.bio}
                  onChange={handleProfileChange}
                  placeholder="Tell SAGE about your academic interests..."
                  className="w-full px-4 py-3 bg-white border-3 border-[#263238] rounded-[16px] font-poppins font-semibold text-sm text-[#263238] focus:outline-none focus:ring-2 focus:ring-[#437067] shadow-[3px_3px_0px_#263238]"
                />
              </div>
            </div>
          </div>

          {/* Section 2: AI Learning Preferences */}
          <div className="bg-[#FAF5EB] border-3 border-[#263238] shadow-[8px_8px_0px_#263238] rounded-[28px] p-5 sm:p-8 space-y-6 relative overflow-hidden">
            <div className="button-noise-overlay opacity-25 pointer-events-none" />

            <div className="border-b-2 border-[#263238]/20 pb-3 relative z-10">
              <h3 className="font-roadrage text-3xl text-[#263238] tracking-wide">
                AI Learning Preferences
              </h3>
              <p className="font-poppins text-xs font-semibold text-[#5F6B6D]">
                Customize how SAGE AI delivers tutored explanations and quizzes.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
              {/* Custom Neubrutalist Dropdown: Preferred Socratic Style */}
              <CustomSelect
                label="Preferred Socratic Style"
                name="learningStyle"
                value={profile.learningStyle}
                options={styleOptions}
                onChange={handleProfileChange}
              />

              {/* Custom Neubrutalist Dropdown: Preferred Response Language */}
              <CustomSelect
                label="Preferred Response Language"
                name="preferredLanguage"
                value={profile.preferredLanguage}
                options={languageOptions}
                onChange={handleProfileChange}
              />
            </div>
          </div>

          {/* Section 3: Password & Security */}
          <div className="bg-[#FAF5EB] border-3 border-[#263238] shadow-[8px_8px_0px_#263238] rounded-[28px] p-5 sm:p-8 space-y-6 relative overflow-hidden">
            <div className="button-noise-overlay opacity-25 pointer-events-none" />

            <div className="border-b-2 border-[#263238]/20 pb-3 relative z-10">
              <h3 className="font-roadrage text-3xl text-[#263238] tracking-wide">
                Security & Password
              </h3>
              <p className="font-poppins text-xs font-semibold text-[#5F6B6D]">
                Update your account password (leave blank to keep current password).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 relative z-10">
              <div>
                <label className="block font-poppins text-xs font-extrabold text-[#263238] uppercase mb-1.5">
                  Current Password
                </label>
                <input
                  type="password"
                  name="currentPassword"
                  placeholder="••••••••"
                  value={passwordData.currentPassword}
                  onChange={handlePasswordChange}
                  className="w-full px-4 py-3 bg-white border-3 border-[#263238] rounded-[16px] font-poppins font-semibold text-sm text-[#263238] focus:outline-none focus:ring-2 focus:ring-[#437067] shadow-[3px_3px_0px_#263238]"
                />
              </div>

              <div>
                <label className="block font-poppins text-xs font-extrabold text-[#263238] uppercase mb-1.5">
                  New Password
                </label>
                <input
                  type="password"
                  name="newPassword"
                  placeholder="••••••••"
                  value={passwordData.newPassword}
                  onChange={handlePasswordChange}
                  className="w-full px-4 py-3 bg-white border-3 border-[#263238] rounded-[16px] font-poppins font-semibold text-sm text-[#263238] focus:outline-none focus:ring-2 focus:ring-[#437067] shadow-[3px_3px_0px_#263238]"
                />
              </div>

              <div>
                <label className="block font-poppins text-xs font-extrabold text-[#263238] uppercase mb-1.5">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="••••••••"
                  value={passwordData.confirmPassword}
                  onChange={handlePasswordChange}
                  className="w-full px-4 py-3 bg-white border-3 border-[#263238] rounded-[16px] font-poppins font-semibold text-sm text-[#263238] focus:outline-none focus:ring-2 focus:ring-[#437067] shadow-[3px_3px_0px_#263238]"
                />
              </div>
            </div>
          </div>

          {/* Submit Action Button */}
          <div className="flex justify-end pt-2 sm:pt-4">
            <button
              type="submit"
              disabled={isSaving}
              className="w-full sm:w-auto bg-[#F7695F] text-white border-3 border-[#263238] shadow-[5px_5px_0px_#263238] rounded-2xl px-10 py-4 font-poppins font-black text-base sm:text-lg hover:bg-[#e2574d] hover:scale-[1.02] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer relative overflow-hidden disabled:opacity-50"
            >
              <span className="button-noise-overlay opacity-30 pointer-events-none" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                {isSaving ? (
                  <>
                    <span className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Saving Profile...</span>
                  </>
                ) : (
                  <span>Save Profile Changes</span>
                )}
              </span>
            </button>
          </div>

        </form>
      </main>

      {/* 3. Interactive Edit Avatar Modal Dialog */}
      {isAvatarModalOpen && (
        <div className="fixed inset-0 z-[10000] bg-[#263238]/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF5EB] border-3 border-[#263238] shadow-[10px_10px_0px_#263238] rounded-[28px] max-w-lg w-full p-6 space-y-6 relative overflow-hidden animate-scale-up">
            <div className="button-noise-overlay opacity-25 pointer-events-none" />

            <div className="flex items-center justify-between border-b-2 border-[#263238]/20 pb-3 relative z-10">
              <h3 className="font-roadrage text-3xl text-[#263238] tracking-wide">
                Choose Profile Avatar
              </h3>
              <button
                onClick={() => setIsAvatarModalOpen(false)}
                className="w-8 h-8 rounded-full border-2 border-[#263238] bg-[#F7695F] text-white font-bold text-sm flex items-center justify-center hover:scale-110 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Presets Grid */}
            <div className="space-y-3 relative z-10">
              <label className="block font-poppins text-xs font-extrabold text-[#263238] uppercase">
                Select Mascot Preset Avatar:
              </label>
              <div className="grid grid-cols-3 gap-4">
                {presetAvatars.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setProfile({ ...profile, avatarUrl: preset.url });
                      setIsAvatarModalOpen(false);
                    }}
                    className={`p-0 rounded-2xl border-3 border-[#263238] overflow-hidden aspect-square transition-all cursor-pointer relative ${
                      profile.avatarUrl === preset.url
                        ? 'bg-[#E8B84A] shadow-[4px_4px_0px_#263238] scale-105 ring-4 ring-[#F7695F]'
                        : 'bg-[#B8A6D9] hover:scale-105 shadow-[2px_2px_0px_#263238]'
                    }`}
                  >
                    <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Upload Custom Picture Option */}
            <div className="pt-2 border-t-2 border-[#263238]/20 space-y-3 relative z-10">
              <label className="block font-poppins text-xs font-extrabold text-[#263238] uppercase">
                Or Upload Custom Photo:
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleCustomImageUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full bg-[#437067] text-white border-3 border-[#263238] shadow-[4px_4px_0px_#263238] rounded-xl py-3.5 px-4 font-poppins font-black text-sm hover:bg-[#345952] hover:scale-[1.01] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                <span>Upload Custom Photo from Device</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
