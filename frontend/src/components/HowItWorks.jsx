import React from 'react';

export default function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Upload Study Material',
      desc: 'Upload PDFs, DOCX files, handwritten notes, or previous year papers in seconds.',
      image: '/assets/w1.png',
      headerBg: '#F7695F', // Coral Pink
      tapeColor: '#ffc4b8',
    },
    {
      num: '02',
      title: 'AI Analyses',
      desc: 'Our AI breaks down your material, identifies key concepts, maps relationships between topics, and prepares personalized study material.',
      image: '/assets/w2.png',
      headerBg: '#f9d371', // Gold Yellow
      tapeColor: '#ffe596',
    },
    {
      num: '03',
      title: 'Learn Interactively',
      desc: 'Ask questions, generate flashcards, solve practice tests, summarize chapters, and receive instant explanations tailored to your learning style.',
      image: '/assets/w3.png',
      headerBg: '#cdb4db', // Lavender Purple
      tapeColor: '#e5d4ee',
    },
    {
      num: '04',
      title: 'Ace Your Exams',
      desc: 'Track your progress, overcome weak spots, and prepare confidently with AI-powered revision.',
      image: '/assets/w4.png',
      headerBg: '#a3c9a8', // Mint Sage
      tapeColor: '#c5e2c9',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-[#f6e3ce] text-[#263238] relative overflow-hidden">
      {/* Background Paper Grain Noise Filter */}
      <div className="noise-overlay opacity-25" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Section Header (96px Title, Slate Grey Tagline) */}
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-4">
          <h2 className="font-roadrage text-6xl sm:text-7xl lg:text-[96px] leading-none font-normal tracking-wide text-[#263238]">
            How SAGE works
          </h2>
          <p className="font-poppins text-base sm:text-lg text-[#5F6B6D] font-medium leading-relaxed max-w-2xl mx-auto">
            From uploading your study material to personalized AI-powered revision, Sage guides you through every step.
          </p>
        </div>

        {/* 4 Step Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((step) => (
            <div 
              key={step.num}
              className="neo-card bg-[#f6e3ce] border-3 border-[#263238] shadow-[6px_6px_0px_#263238] rounded-[24px] flex flex-col h-full overflow-hidden hover:scale-[1.02] transition-transform duration-200"
            >
              {/* Card Illustration Banner with Full Edge-to-Edge Image Fill */}
              <div 
                className="w-full h-64 border-b-3 border-[#263238] p-0 flex items-center justify-center overflow-hidden relative"
                style={{ backgroundColor: step.headerBg }}
              >
                {/* Embedded Noise Grain Layer inside Card Banner */}
                <div className="button-noise-overlay opacity-30 pointer-events-none z-15" />

                {/* Full-width image filling the banner box */}
                <img 
                  src={step.image} 
                  alt={step.title} 
                  className="w-full h-full object-cover object-bottom relative z-10"
                />
              </div>

              {/* Card Content Body using Section Background Color (#f6e3ce) */}
              <div className="p-6 bg-[#f6e3ce] flex flex-col flex-grow items-center text-center">
                <span className="font-roadrage text-4xl lg:text-5xl font-normal text-[#263238] mb-1">
                  {step.num}
                </span>
                <h3 className="font-roadrage text-2xl sm:text-3xl font-normal text-[#263238] mb-3 leading-snug">
                  {step.title}
                </h3>
                <p className="font-poppins text-sm sm:text-base text-[#5F6B6D] font-medium leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
