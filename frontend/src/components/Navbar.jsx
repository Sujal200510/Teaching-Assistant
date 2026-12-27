import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ onOpenModal, onOpenChatbot, onOpenAccount }) {
  const { user } = useAuth();

  const getFirstName = (name) => {
    if (!name) return 'Scholar';
    return name.split(' ')[0];
  };

  return (
    <header className="sticky top-0 z-50 py-4 px-4 sm:px-6 lg:px-10 bg-[#f5eedc]/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Brand Logo Mascot */}
        <a href="#" className="flex items-center gap-3 group text-decoration-none">
          <div className="w-12 h-12 rounded-[14px] border-3 border-[#263238] bg-[#437067] p-0 overflow-hidden flex items-center justify-center shadow-[3px_3px_0px_#263238] group-hover:rotate-6 transition-transform">
            <img src="/assets/logo.png" alt="SAGE Mascot" className="w-full h-full object-cover" />
          </div>
        </a>

        {/* Center Nav Pill */}
        <nav className="hidden md:flex items-center gap-6 sm:gap-8 bg-transparent border-3 border-[#263238] shadow-[4px_4px_0px_#263238] rounded-[16px] px-7 py-2">
          <a
            href="#about"
            className="font-poppins text-base font-extrabold text-[#263238] hover:text-[#437067] transition-colors"
          >
            About
          </a>
          <a
            href="#how-it-works"
            className="font-poppins text-base font-extrabold text-[#263238] hover:text-[#437067] transition-colors"
          >
            How it Works
          </a>
          <a
            href="#features"
            className="font-poppins text-base font-extrabold text-[#263238] hover:text-[#437067] transition-colors"
          >
            Features
          </a>
          <a
            href="#chatbot"
            onClick={(e) => {
              e.preventDefault();
              if (onOpenChatbot) onOpenChatbot();
            }}
            className="font-poppins text-base font-extrabold text-[#263238] hover:text-[#437067] transition-colors cursor-pointer"
          >
            AI Chatbot
          </a>
          <a
            href="#reviews"
            className="font-poppins text-base font-extrabold text-[#263238] hover:text-[#437067] transition-colors"
          >
            Reviews
          </a>
        </nav>

        {/* Right Action Button (Log In vs. User Profile) */}
        <div className="flex items-center gap-3">
          {user ? (
            <button
              onClick={onOpenAccount}
              className="flex items-center gap-2.5 bg-[#FAF5EB] border-3 border-[#263238] shadow-[4px_4px_0px_#263238] rounded-[16px] px-3 py-1.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#263238] transition-all cursor-pointer"
              title="Account Settings"
            >
              <div className="w-8 h-8 rounded-xl bg-[#B8A6D9] border-2 border-[#263238] overflow-hidden flex items-center justify-center shrink-0">
                <img src={user.avatar_url || '/assets/a1.png'} alt={user.full_name} className="w-full h-full object-cover" />
              </div>
              <span className="font-poppins font-black text-sm text-[#263238] pr-1">
                {getFirstName(user.full_name)}
              </span>
            </button>
          ) : (
            <button
              onClick={() => onOpenModal('Log In')}
              className="relative overflow-hidden bg-[#F8806F] text-white px-7 py-2 text-base font-poppins font-black tracking-wide border-3 border-[#263238] shadow-[4px_4px_0px_#263238] hover:bg-[#e88c76] hover:scale-[1.02] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
              style={{ borderRadius: '16px' }}
            >
              <span className="button-noise-overlay" style={{ borderRadius: '13px' }} />
              <span className="relative z-10 font-poppins font-black text-white">Log In</span>
            </button>
          )}
        </div>

      </div>
    </header>
  );
}
