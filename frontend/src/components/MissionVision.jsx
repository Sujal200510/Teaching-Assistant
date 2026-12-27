import React from 'react';

export default function MissionVision() {
  return (
    <div className="w-full">
      {/* 1. Our Mission Section (Figma Node 24-315) */}
      <section 
        className="py-20 px-4 sm:px-6 lg:px-8 bg-cover bg-center relative"
        style={{ backgroundImage: `url('/assets/mission-bg.png')` }}
      >
        {/* Paper Grain Noise Overlay */}
        <div className="noise-overlay opacity-20 pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="bg-[#f6e3ce] border-3 border-[#263238] shadow-[8px_8px_0px_#263238] rounded-[28px] p-8 sm:p-14 lg:p-16 text-center">
            <h2 className="font-roadrage text-6xl sm:text-7xl lg:text-[96px] leading-none text-[#263238] mb-6 tracking-wide">
              Our Mission
            </h2>
            <p className="font-poppins text-lg sm:text-xl lg:text-2xl font-semibold text-[#263238] leading-relaxed max-w-3xl mx-auto">
              To eliminate study anxiety by democratizing access to high-fidelity AI tutoring, ensuring every student can master complex subjects regardless of their background or learning style.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Our Vision Section (Figma Node 24-359) */}
      <section 
        className="py-20 px-4 sm:px-6 lg:px-8 bg-cover bg-center relative"
        style={{ backgroundImage: `url('/assets/vision-bg.png')` }}
      >
        {/* Paper Grain Noise Overlay */}
        <div className="noise-overlay opacity-20 pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="bg-[#d8e2ec] border-3 border-[#263238] shadow-[8px_8px_0px_#263238] rounded-[28px] p-8 sm:p-14 lg:p-16 text-center">
            <h2 className="font-roadrage text-6xl sm:text-7xl lg:text-[96px] leading-none text-[#263238] mb-6 tracking-wide">
              Our Vision
            </h2>
            <p className="font-poppins text-lg sm:text-xl lg:text-2xl font-semibold text-[#263238] leading-relaxed max-w-3xl mx-auto">
              A future where education is truly personalized, where every student has a tireless, intelligent companion that understands their unique cognitive profile and empowers them to reach their full potential.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
