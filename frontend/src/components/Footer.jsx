import React from 'react';

export default function Footer() {
  return (
    <footer id="reviews" className="bg-[#437067] py-16 sm:py-20 px-4 sm:px-6 lg:px-10 text-[#263238] relative overflow-hidden">
      {/* Background Paper Grain Noise Filter */}
      <div className="noise-overlay opacity-25 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-12">
        
        {/* Upper Footer Grid: Tilted Logo Card + Tilted Navigation Stack + Tilted Lavender Social Icon Pill */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10">
          
          {/* Left Neubrutalist Card: SAGE Logo & Description Box (Tilted -2deg) */}
          <div className="border-3 border-[#263238] shadow-[6px_6px_0px_#263238] rounded-[24px] overflow-hidden max-w-xl w-full flex flex-col transform lg:-rotate-2 hover:rotate-0 transition-transform duration-300">
            
            {/* Top Half: Butter Cream Banner with Footer Logo (#FDEEC8) */}
            <div className="bg-[#FDEEC8] p-6 sm:p-8 flex items-center justify-center border-b-3 border-[#263238] relative">
              <div className="button-noise-overlay opacity-30 pointer-events-none" />
              <img 
                src="/assets/footer-logo.png" 
                alt="Sage AI Footer Logo" 
                className="h-24 sm:h-28 max-w-full object-contain relative z-10 drop-shadow-xs" 
              />
            </div>

            {/* Bottom Half: Charcoal Grey Details Box with #FDEEC8 Text */}
            <div className="bg-[#455255] p-6 sm:p-8 flex flex-col items-center text-center relative">
              <div className="button-noise-overlay opacity-30 pointer-events-none" />
              <h3 className="font-roadrage text-4xl sm:text-5xl text-[#FDEEC8] mb-2 tracking-wide relative z-10">
                SAGE
              </h3>
              <p className="font-poppins text-sm sm:text-base font-semibold text-[#FDEEC8] leading-relaxed max-w-md relative z-10">
                Helping students learn smarter with AI-powered education, providing clarity and curiosity in every lesson.
              </p>
            </div>

          </div>

          {/* Right Area: Golden Yellow Menu Stack Card + Lavender Accent Icon Pill */}
          <div className="flex items-center gap-6 w-full lg:w-auto justify-center">
            
            {/* Golden Yellow Menu Card with Horizontal Dividers (Tilted +2deg) */}
            <div className="bg-[#E8B84A] border-3 border-[#263238] shadow-[6px_6px_0px_#263238] rounded-[24px] p-5 sm:p-6 w-60 sm:w-72 relative overflow-hidden transform lg:rotate-2 hover:rotate-0 transition-transform duration-300">
              <div className="button-noise-overlay opacity-30 pointer-events-none" />
              <nav className="flex flex-col relative z-10">
                <a 
                  href="#" 
                  className="font-poppins text-lg font-bold text-[#263238] hover:text-[#437067] transition-colors text-center py-2.5 border-b-2 border-[#263238]/30"
                >
                  Home
                </a>
                <a 
                  href="#about" 
                  className="font-poppins text-lg font-bold text-[#263238] hover:text-[#437067] transition-colors text-center py-2.5 border-b-2 border-[#263238]/30"
                >
                  About
                </a>
                <a 
                  href="#features" 
                  className="font-poppins text-lg font-bold text-[#263238] hover:text-[#437067] transition-colors text-center py-2.5 border-b-2 border-[#263238]/30"
                >
                  Features
                </a>
                <a 
                  href="#how-it-works" 
                  className="font-poppins text-lg font-bold text-[#263238] hover:text-[#437067] transition-colors text-center py-2.5 border-b-2 border-[#263238]/30"
                >
                  How it Works
                </a>
                <a 
                  href="#reviews" 
                  className="font-poppins text-lg font-bold text-[#263238] hover:text-[#437067] transition-colors text-center py-2.5"
                >
                  Reviews
                </a>
              </nav>
            </div>

            {/* Lavender Vertical Pill Card with Social & Contact Icons ONLY (No Text) */}
            <div className="bg-[#B8A6D9] border-3 border-[#263238] shadow-[6px_6px_0px_#263238] rounded-[24px] w-16 sm:w-20 h-64 sm:h-[300px] relative overflow-hidden flex flex-col items-center justify-around py-6 transform lg:-rotate-2 hover:rotate-0 transition-transform duration-300">
              <div className="button-noise-overlay opacity-30 pointer-events-none" />
              
              <div className="relative z-10 flex flex-col items-center justify-around h-full gap-6">
                {/* Email Support Icon */}
                <a 
                  href="mailto:support@sage.ai" 
                  aria-label="Email Customer Support"
                  title="support@sage.ai"
                  className="p-2 text-[#263238] hover:text-[#437067] hover:scale-125 transition-all"
                >
                  <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </a>

                {/* Phone Support Icon */}
                <a 
                  href="tel:+18005557243" 
                  aria-label="Call Customer Support"
                  title="+1 (800) SAGE-AI"
                  className="p-2 text-[#263238] hover:text-[#437067] hover:scale-125 transition-all"
                >
                  <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </a>

                {/* Instagram Social Icon */}
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  aria-label="Instagram Profile"
                  title="@sage.ai"
                  className="p-2 text-[#263238] hover:text-[#437067] hover:scale-125 transition-all"
                >
                  <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
              </div>

            </div>

          </div>

        </div>

        {/* Bottom Coral Copyright Banner Box */}
        <div className="bg-[#F7695F] border-3 border-[#263238] shadow-[6px_6px_0px_#263238] rounded-[24px] py-4 px-8 text-center relative overflow-hidden">
          <div className="button-noise-overlay opacity-30 pointer-events-none" />
          <p className="font-poppins text-sm sm:text-base font-bold text-white tracking-wide relative z-10">
            © 2024 Sage AI. Premium Academic Excellence.
          </p>
        </div>

      </div>
    </footer>
  );
}
