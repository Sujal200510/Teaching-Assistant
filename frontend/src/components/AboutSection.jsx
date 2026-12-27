import React from 'react';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-[#437067] text-[#f5eedc] relative overflow-hidden">
      {/* Background Vintage Noise Filter */}
      <div className="noise-overlay opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Neubrutalist Image Card (Image Fills Container Box Edge-to-Edge) */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="border-3 border-[#263238] shadow-[8px_8px_0px_#263238] rounded-[24px] overflow-hidden max-w-lg w-full transition-transform hover:scale-[1.01]">
              <img
                src="/assets/about-us.png"
                alt="About Sage Multimodal AI Learning"
                className="w-full h-auto object-cover block"
              />
            </div>
          </div>

          {/* Right Column: Copy & Feature Highlights */}
          <div className="lg:col-span-6 space-y-6">

            {/* Section Title set to 96px */}
            <h2 className="font-roadrage text-6xl sm:text-7xl lg:text-[96px] leading-none text-[#f9d371] tracking-wide">
              About Sage
            </h2>

            {/* Lead Description */}
            <p className="font-poppins text-base sm:text-lg text-[#f5eedc]/95 font-normal leading-relaxed max-w-xl">
              Sage combines cutting-edge multimodal AI integrating text, voice, and vision to understand complex academic materials. We believe that every student learns differently, and our platform adapts to your unique style, transforming dense course materials into interactive, high-retention experiences.
            </p>

            {/* Feature Highlights Grid */}
            <div className="space-y-6 pt-2">

              {/* Feature 1 */}
              <div className="border-l-4 border-[#f9d371] pl-4 space-y-1">
                <h3 className="font-roadrage text-3xl sm:text-4xl text-[#f9d371] tracking-wide">
                  Smart Multimodal Analysis
                </h3>
                <p className="font-poppins text-sm sm:text-base text-[#f5eedc]/90 leading-relaxed">
                  We process everything from complex equations and handwritten notes to recorded lectures, extracting core concepts with precision.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="border-l-4 border-[#f9d371] pl-4 space-y-1">
                <h3 className="font-roadrage text-3xl sm:text-4xl text-[#f9d371] tracking-wide">
                  Personalized Study Paths
                </h3>
                <p className="font-poppins text-sm sm:text-base text-[#f5eedc]/90 leading-relaxed">
                  Our AI adapts in real-time to your learning speed, focusing more on areas where you struggle and accelerating through what you've mastered.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="border-l-4 border-[#f9d371] pl-4 space-y-1">
                <h3 className="font-roadrage text-3xl sm:text-4xl text-[#f9d371] tracking-wide">
                  Exam-Ready Insights
                </h3>
                <p className="font-poppins text-sm sm:text-base text-[#f5eedc]/90 leading-relaxed">
                  By analyzing previous year papers and exam patterns, Sage helps you focus on the most high-impact topics for your upcoming tests.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
