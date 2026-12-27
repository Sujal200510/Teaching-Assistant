import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Modal({ isOpen, mode: initialMode, onClose, onOpenAccount, onOpenChatbot }) {
  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'signup'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [studySubject, setStudySubject] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [localError, setLocalError] = useState(null);

  const { login, signup, user } = useAuth();

  useEffect(() => {
    if (initialMode === 'Log In') {
      setActiveTab('login');
    } else {
      setActiveTab('signup');
    }
    setLocalError(null);
    setSubmitted(false);
  }, [initialMode, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError(null);
    setIsSubmitting(true);

    if (activeTab === 'login') {
      const res = await login(email, password);
      setIsSubmitting(false);
      if (res.success) {
        setSubmitted(true);
      } else {
        setLocalError(res.error || 'Invalid credentials.');
      }
    } else {
      if (!fullName.trim()) {
        setLocalError('Please provide your full name.');
        setIsSubmitting(false);
        return;
      }
      if (password.length < 6) {
        setLocalError('Password must be at least 6 characters long.');
        setIsSubmitting(false);
        return;
      }

      const res = await signup(fullName, email, password, studySubject);
      setIsSubmitting(false);
      if (res.success) {
        setSubmitted(true);
      } else {
        setLocalError(res.error || 'Registration failed.');
      }
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setLocalError(null);
    setFullName('');
    setEmail('');
    setPassword('');
    setStudySubject('');
    onClose();
  };

  const handleGetStarted = () => {
    handleReset();
    if (onOpenChatbot) {
      onOpenChatbot();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#263238]/70 backdrop-blur-xs animate-fade-in">
      <div className="bg-[#FAF5EB] border-3 border-[#263238] shadow-[10px_10px_0px_#263238] rounded-[28px] max-w-lg w-full p-6 sm:p-8 relative overflow-hidden animate-scale-up">
        
        {/* Background Paper Grain Noise Filter */}
        <div className="button-noise-overlay opacity-25 pointer-events-none" />

        {/* Top Close Badge Button */}
        <button 
          onClick={handleReset}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full border-3 border-[#263238] bg-[#F7695F] text-white font-poppins font-black text-lg hover:scale-110 active:translate-x-0.5 active:translate-y-0.5 shadow-[3px_3px_0px_#263238] transition-transform flex items-center justify-center cursor-pointer"
          aria-label="Close modal"
        >
          ✕
        </button>

        {submitted ? (
          /* Submission Success View */
          <div className="relative z-10 text-center space-y-6 py-6">
            <img src="/assets/logo.png" alt="Sage Owl Mascot" className="w-16 h-16 sm:w-20 sm:h-20 object-contain mx-auto drop-shadow-md" />
            <h3 className="font-roadrage text-4xl text-[#263238] tracking-wide">
              {activeTab === 'login' ? `Welcome Back, ${user?.full_name || 'Scholar'}!` : 'Account Created!'}
            </h3>
            <p className="font-poppins text-sm sm:text-base font-semibold text-[#5F6B6D] leading-relaxed max-w-sm mx-auto">
              {activeTab === 'login' 
                ? 'You have successfully logged into your Sage workspace. Your learning notes and chat history are synced.' 
                : `Awesome! We have prepared your personalized AI study companion for ${user?.study_subject || studySubject || 'your academic courses'}.`}
            </p>
            <button 
              onClick={handleGetStarted}
              className="relative overflow-hidden bg-[#437067] text-[#FAF5EB] px-8 py-3 text-lg font-poppins font-black border-3 border-[#263238] shadow-[4px_4px_0px_#263238] hover:bg-[#375b54] hover:scale-[1.02] active:translate-x-1 active:translate-y-1 transition-all cursor-pointer"
              style={{ borderRadius: '18px' }}
            >
              <span className="button-noise-overlay opacity-40 pointer-events-none" />
              <span className="relative z-10">Start Chatting with SAGE</span>
            </button>
          </div>
        ) : (
          /* Modal Form View */
          <div className="relative z-10 space-y-6">
            
            {/* Modal Header */}
            <div className="flex items-center gap-4">
              <img src="/assets/logo.png" alt="Sage Owl Mascot" className="w-12 h-12 sm:w-14 sm:h-14 object-contain shrink-0 drop-shadow-md" />
              <div>
                <h3 className="font-roadrage text-3xl sm:text-4xl text-[#263238] leading-none tracking-wide">
                  {activeTab === 'login' ? 'Welcome Back' : 'Join SAGE AI'}
                </h3>
                <p className="font-poppins text-xs sm:text-sm font-semibold text-[#5F6B6D] mt-1">
                  {activeTab === 'login' ? 'Sign in to access your saved notes and AI tutor.' : 'Create an account to unlock personalized AI learning.'}
                </p>
              </div>
            </div>

            {/* Mode Switcher Tabs (Log In vs. Sign Up) */}
            <div className="flex items-center p-1.5 bg-[#ecebd9] border-3 border-[#263238] rounded-[20px] shadow-[4px_4px_0px_#263238]">
              <button
                type="button"
                onClick={() => { setActiveTab('login'); setLocalError(null); }}
                className={`flex-1 py-2 text-sm font-poppins font-black transition-all rounded-[14px] cursor-pointer ${
                  activeTab === 'login' 
                    ? 'bg-[#F7695F] text-white border-2 border-[#263238] shadow-[2px_2px_0px_#263238]' 
                    : 'text-[#5F6B6D] hover:text-[#263238]'
                }`}
              >
                Log In
              </button>
              <button
                type="button"
                onClick={() => { setActiveTab('signup'); setLocalError(null); }}
                className={`flex-1 py-2 text-sm font-poppins font-black transition-all rounded-[14px] cursor-pointer ${
                  activeTab === 'signup' 
                    ? 'bg-[#437067] text-white border-2 border-[#263238] shadow-[2px_2px_0px_#263238]' 
                    : 'text-[#5F6B6D] hover:text-[#263238]'
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Error Notification */}
            {localError && (
              <div className="bg-[#fde8e7] border-2 border-[#F7695F] text-[#c93b2b] px-4 py-2.5 rounded-xl font-poppins font-bold text-xs flex items-center gap-2 shadow-[2px_2px_0px_#263238]">
                <span>⚠️</span>
                <span>{localError}</span>
              </div>
            )}

            {/* Dynamic Form */}
            <form onSubmit={handleSubmit} className="space-y-4 pt-1">
              
              {/* Full Name field (Sign Up mode only) */}
              {activeTab === 'signup' && (
                <div>
                  <label className="block font-poppins text-xs font-extrabold text-[#263238] uppercase mb-1">
                    Full Name
                  </label>
                  <input 
                    type="text" 
                    required
                    placeholder="Alex Johnson"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white border-3 border-[#263238] rounded-[16px] font-poppins font-semibold text-sm text-[#263238] focus:outline-none focus:ring-2 focus:ring-[#437067] shadow-[3px_3px_0px_#263238]"
                  />
                </div>
              )}

              {/* Email Address field */}
              <div>
                <label className="block font-poppins text-xs font-extrabold text-[#263238] uppercase mb-1">
                  Email Address
                </label>
                <input 
                  type="email" 
                  required
                  placeholder="student@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border-3 border-[#263238] rounded-[16px] font-poppins font-semibold text-sm text-[#263238] focus:outline-none focus:ring-2 focus:ring-[#437067] shadow-[3px_3px_0px_#263238]"
                />
              </div>

              {/* Password field */}
              <div>
                <label className="block font-poppins text-xs font-extrabold text-[#263238] uppercase mb-1">
                  Password
                </label>
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border-3 border-[#263238] rounded-[16px] font-poppins font-semibold text-sm text-[#263238] focus:outline-none focus:ring-2 focus:ring-[#437067] shadow-[3px_3px_0px_#263238]"
                />
              </div>

              {/* Study Focus field (Sign Up mode only) */}
              {activeTab === 'signup' && (
                <div>
                  <label className="block font-poppins text-xs font-extrabold text-[#263238] uppercase mb-1">
                    Major / Primary Subject
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. Computer Science, Chemistry, History"
                    value={studySubject}
                    onChange={(e) => setStudySubject(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white border-3 border-[#263238] rounded-[16px] font-poppins font-semibold text-sm text-[#263238] focus:outline-none focus:ring-2 focus:ring-[#437067] shadow-[3px_3px_0px_#263238]"
                  />
                </div>
              )}

              {/* Submit Button */}
              <button 
                type="submit"
                disabled={isSubmitting}
                className={`w-full relative overflow-hidden text-white py-3.5 px-6 font-poppins font-black text-base border-3 border-[#263238] shadow-[4px_4px_0px_#263238] hover:scale-[1.01] active:translate-x-1 active:translate-y-1 transition-all mt-4 cursor-pointer disabled:opacity-50 disabled:pointer-events-none ${
                  activeTab === 'login' ? 'bg-[#F7695F] hover:bg-[#e2574d]' : 'bg-[#437067] hover:bg-[#375b54]'
                }`}
                style={{ borderRadius: '18px' }}
              >
                <span className="button-noise-overlay opacity-30 pointer-events-none" />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>{activeTab === 'login' ? 'Signing In...' : 'Creating Account...'}</span>
                    </>
                  ) : (
                    activeTab === 'login' ? 'Sign In' : 'Create Free Account'
                  )}
                </span>
              </button>

              {/* Toggle Mode Footer Link */}
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab(activeTab === 'login' ? 'signup' : 'login');
                    setLocalError(null);
                  }}
                  className="font-poppins text-xs font-bold text-[#5F6B6D] hover:text-[#263238] underline transition-colors cursor-pointer"
                >
                  {activeTab === 'login' 
                    ? "Don't have an account? Create one" 
                    : "Already have an account? Log In"}
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}
