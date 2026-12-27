import React from 'react';

export default function Reviews() {
  const reviews = [
    {
      id: 1,
      quote: "Sage completely eliminated my exam anxiety. The Socratic AI tutor broke down complex organic chemistry mechanisms step-by-step until I truly understood them!",
      name: "Aarav Sharma",
      role: "Computer Science Senior @ IIT Delhi",
      rating: 5,
      bg: "#F7695FCC", // Coral Pink 80%
      colSpan: "lg:col-span-7",
      tilt: "lg:-rotate-2",
    },
    {
      id: 2,
      quote: "The voice oral exam prep feels like talking to a real professor. Boosted my GPA from 3.2 to 3.9 in one semester!",
      name: "Sophia Chen",
      role: "Pre-Med @ Stanford University",
      rating: 5,
      bg: "#E8B84ACC", // Golden Yellow 80%
      colSpan: "lg:col-span-5",
      tilt: "lg:rotate-2",
    },
    {
      id: 3,
      quote: "Uploading 200-page research papers and getting instant AI analysis and key argument synopses saves me 15 hours every single week.",
      name: "Marcus Vance",
      role: "Law Scholar @ Oxford University",
      rating: 5,
      bg: "#B8A6D9CC", // Soft Lavender 80%
      colSpan: "lg:col-span-5",
      tilt: "lg:rotate-2",
    },
    {
      id: 4,
      quote: "The adaptive mock exams targeted my exact weak spots. I passed my financial analyst licensing exam on the very first try!",
      name: "Elena Rostova",
      role: "Finance Major @ LSE",
      rating: 5,
      bg: "#78A88ACC", // Mint Green 80%
      colSpan: "lg:col-span-7",
      tilt: "lg:-rotate-2",
    },
    {
      id: 5,
      quote: "Sage is hands down the best AI study companion. The neubrutalist UI makes study sessions genuinely engaging and intuitive.",
      name: "Devon Taylor",
      role: "Data Science @ UC Berkeley",
      rating: 5,
      bg: "#FDEEC8", // Soft Butter Cream
      colSpan: "lg:col-span-8",
      tilt: "lg:-rotate-1",
    },
    {
      id: 6,
      statNumber: "4.9 / 5.0",
      statLabel: "50,000+ Active Students Worldwide",
      name: "Trusted Globally",
      role: "Across 120+ Universities",
      rating: 5,
      bg: "#437067", // Dark Sage Green
      textColor: "#FDEEC8",
      colSpan: "lg:col-span-4",
      tilt: "lg:rotate-2",
      isStatCard: true,
    },
  ];

  return (
    <section id="reviews" className="py-20 bg-[#f6e3ce] text-[#263238] relative overflow-hidden">
      {/* Background Paper Grain Noise Filter */}
      <div className="noise-overlay opacity-25 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-4">
          <h2 className="font-roadrage text-6xl sm:text-7xl lg:text-[96px] leading-none font-normal tracking-wide text-[#263238]">
            Loved by Students
          </h2>
          <p className="font-poppins text-base sm:text-lg text-[#5F6B6D] font-medium leading-relaxed max-w-2xl mx-auto">
            Discover how Sage AI transforms exam prep, research, and daily study routines across top universities worldwide.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className={`${rev.colSpan} border-3 border-[#263238] shadow-[6px_6px_0px_#263238] rounded-[24px] p-6 sm:p-8 flex flex-col justify-between transform ${rev.tilt} hover:rotate-0 hover:scale-[1.02] transition-all duration-300 relative overflow-hidden`}
              style={{ backgroundColor: rev.bg }}
            >
              {/* Paper Grain Noise Layer */}
              <div className="button-noise-overlay opacity-30 pointer-events-none" />

              {rev.isStatCard ? (
                /* Stat Card Layout */
                <div className="relative z-10 flex flex-col justify-between h-full text-center py-4">
                  <div className="space-y-2">
                    <span className="font-roadrage text-5xl sm:text-6xl text-[#FDEEC8] block tracking-wide">
                      {rev.statNumber}
                    </span>
                    <p className="font-poppins text-sm sm:text-base font-bold text-[#FDEEC8]">
                      {rev.statLabel}
                    </p>
                  </div>
                  <div className="pt-6 border-t-2 border-[#FDEEC8]/30 mt-6">
                    <p className="font-poppins text-xs font-semibold text-[#FDEEC8]/80 uppercase tracking-wider">
                      {rev.name} • {rev.role}
                    </p>
                  </div>
                </div>
              ) : (
                /* Review Card Layout */
                <div className="relative z-10 flex flex-col justify-between h-full space-y-6">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 fill-[#263238]" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  {/* Quote Body */}
                  <p className="font-poppins text-base sm:text-lg font-medium text-[#263238] leading-relaxed">
                    "{rev.quote}"
                  </p>

                  {/* Author Meta */}
                  <div className="pt-4 border-t-2 border-[#263238]/20 flex items-center justify-between">
                    <div>
                      <h4 className="font-poppins text-base font-extrabold text-[#263238]">
                        {rev.name}
                      </h4>
                      <p className="font-poppins text-xs font-semibold text-[#5F6B6D]">
                        {rev.role}
                      </p>
                    </div>
                    <span className="font-roadrage text-xl text-[#263238]/60">SAGE</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
