import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import HowItWorks from './components/HowItWorks';
import MissionVision from './components/MissionVision';
import AcademicSuite from './components/AcademicSuite';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import Modal from './components/Modal';
import Chatbot from './components/Chatbot';
import ChatbotPage from './components/ChatbotPage';
import AccountPage from './components/AccountPage';
import { AuthProvider, useAuth } from './context/AuthContext';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('landing'); // 'landing', 'chatbot', or 'account'
  const [modalState, setModalState] = useState({ isOpen: false, mode: 'Start Learning' });
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showFab, setShowFab] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      // Appear after user scrolls past Hero section (350px)
      if (window.scrollY > 350) {
        setShowFab(true);
      } else {
        setShowFab(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenModal = (mode = 'Start Learning') => {
    setModalState({ isOpen: true, mode });
  };

  const handleCloseModal = () => {
    setModalState({ isOpen: false, mode: 'Start Learning' });
  };

  const handleToggleChatbot = () => {
    setCurrentPage('chatbot');
  };

  // If user is on the Account Settings Page
  if (currentPage === 'account') {
    return (
      <AccountPage 
        onBackToHome={() => setCurrentPage('landing')} 
        onBackToChatbot={() => setCurrentPage('chatbot')}
        onOpenLogin={() => handleOpenModal('Log In')}
      />
    );
  }

  // If user is on the dedicated Chatbot Web Page
  if (currentPage === 'chatbot') {
    return (
      <ChatbotPage 
        onBackToHome={() => setCurrentPage('landing')} 
        onOpenAccount={() => setCurrentPage('account')}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f4eedb] font-body selection:bg-[#f9d371] selection:text-[#1e1e1e] relative">
      {/* Top Sticky Navigation */}
      <Navbar 
        onOpenModal={handleOpenModal} 
        onOpenChatbot={() => setCurrentPage('chatbot')}
        onOpenAccount={() => setCurrentPage('account')}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero onStartLearning={() => setCurrentPage('chatbot')} />

        {/* About Sage Section */}
        <AboutSection />

        {/* How SAGE works Section */}
        <HowItWorks />

        {/* Our Mission & Our Vision Banner Blocks */}
        <MissionVision />

        {/* Comprehensive Academic Suite Section */}
        <AcademicSuite />

        {/* Student Bento Grid Reviews Section */}
        <Reviews />
      </main>

      {/* Footer Section */}
      <Footer />

      {/* Interactive Signup/Login Modal */}
      <Modal 
        isOpen={modalState.isOpen} 
        mode={modalState.mode} 
        onClose={handleCloseModal}
        onOpenAccount={() => setCurrentPage('account')}
        onOpenChatbot={() => setCurrentPage('chatbot')}
      />

      {/* Quick Drawer Chatbot UI */}
      <Chatbot 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
        onExpandToFullPage={() => setCurrentPage('chatbot')}
      />

      {/* Floating Borderless Sticker Chatbot FAB Toggle Button */}
      <button
        onClick={handleToggleChatbot}
        title={isChatOpen ? "Close SAGE AI Assistant" : "Open SAGE AI Assistant"}
        className={`fixed bottom-6 right-6 z-50 w-32 h-32 sm:w-36 sm:h-36 lg:w-40 lg:h-40 bg-transparent border-0 p-0 hover:scale-110 hover:rotate-6 active:scale-95 transition-all duration-300 cursor-pointer flex items-center justify-center ${
          showFab ? 'opacity-100 translate-y-0' : 'opacity-0 pointer-events-none translate-y-8'
        }`}
      >
        <img 
          src="/assets/chat-toggle-brand.png" 
          alt="SAGE AI Chatbot Sticker Toggle" 
          className="w-full h-full object-contain filter drop-shadow-[5px_5px_0px_#263238]" 
        />
      </button>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
