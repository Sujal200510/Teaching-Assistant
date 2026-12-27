import React from 'react';

export default function Hero({ onStartLearning }) {
  return (
    <section className="relative w-full min-h-[calc(100vh-80px)] overflow-hidden bg-[#f5eedc] flex flex-col justify-between">
      {/* 1. Vintage Noise & Grain Overlay */}
      <div className="noise-overlay" />

      {/* 2. Full-Width Background Wavy Ribbons Layer (Hero img wavys.png) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-10">
        <img
          src="/assets/hero-waves.png"
          alt="Sage Hero Background Waves"
          className="w-full h-full object-cover object-bottom"
          style={{ mixBlendMode: 'multiply' }}
        />
      </div>

      {/* 3. Bottom-Right Student & Owl Illustration Layer (Expanded to Fill Whitespace) */}
      <div className="absolute bottom-0 right-0 z-20 pointer-events-none max-w-[95%] sm:max-w-[68%] lg:max-w-[58%] xl:max-w-[62%] h-auto flex items-end justify-end p-0">
        <img
          src="/assets/hero-student.png"
          alt="Sage Student Studying Illustration"
          className="w-full h-auto object-contain object-right-bottom drop-shadow-md scale-110 transform origin-bottom-right"
          style={{ mixBlendMode: 'multiply' }}
        />
      </div>

      {/* 4. Left Content Grid (Matching Figma screenshot node 16-11) */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 lg:pt-14 pb-28 sm:pb-36 w-full my-auto">
        <div className="max-w-lg lg:max-w-xl flex flex-col items-start text-left space-y-6">

          {/* Main Title using Road Rage font with SAGE at 150px */}
          <h1 className="font-roadrage text-5xl sm:text-6xl lg:text-[76px] font-normal leading-[1.1] tracking-wide text-[#263238] flex flex-wrap items-baseline gap-3">
            <span>Learn Smarter with</span>
            <span className="text-[#437067] text-7xl sm:text-9xl lg:text-[100px] font-normal leading-none inline-block">
              SAGE
            </span>
          </h1>

          {/* Subtitle */}
          <p className="font-poppins text-base sm:text-lg font-extrabold text-[#5F6B6D] leading-relaxed max-w-md">
            Your AI-powered study companion that helps you prepare for exams with personalized learning paths, quizzes, and AI tutoring.
          </p>

          {/* CTA Button matching exact design image */}
          <div className="pt-2">
            <button
              onClick={onStartLearning}
              className="relative overflow-hidden bg-[#437067] text-[#f5eedc] px-8 py-3.5 text-xl font-extrabold tracking-tight border-3 border-[#263238] shadow-[4px_4px_0px_#263238] hover:bg-[#385e56] hover:scale-[1.02] active:translate-x-1 active:translate-y-1 transition-all"
              style={{ borderRadius: '20px' }}
            >
              {/* Embedded Noise Grain Effect inside Button */}
              <span className="button-noise-overlay" style={{ borderRadius: '17px' }} />
              <span className="relative z-10 font-poppins font-black text-[#f5eedc]">Start Learning</span>
            </button>
          </div>

        </div>
      </div>

    </section>
  );
}
