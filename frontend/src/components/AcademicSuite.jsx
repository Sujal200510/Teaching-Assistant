import React, { useState } from 'react';

export default function AcademicSuite() {
  const [activeTab, setActiveTab] = useState(0);

  const features = [
    {
      id: 'socratic',
      num: '01',
      badge: 'AI TUTORING',
      title: 'Socratic AI Tutor',
      subtitle: 'Active Guided Learning',
      desc: 'Engage in deep, contextual conversations about your specific course material. The AI guides you to the answer naturally step-by-step rather than just giving quick solutions.',
      benefits: [
        'Guides learning step-by-step with targeted questions',
        'Prevents passive copying & builds deep comprehension',
        'Tailored to your specific textbook & lecture notes',
      ],
      color: '#F7695F', // Coral Pink
      bgTint: '#F7695F1A',
      previewType: 'chat',
    },
    {
      id: 'analysis',
      num: '02',
      badge: 'DOCUMENT ANALYSIS',
      title: 'Instant Analysis',
      subtitle: 'Multi-Format Processing',
      desc: 'Upload complex research papers, lecture slides, and 200-page textbooks to receive instant summaries, key argument synopses, and formula extractions in seconds.',
      benefits: [
        'Processes 100+ document formats including PDF, DOCX, PPTX',
        'Extracts core theorems, formulas, and key definitions',
        'Saves up to 15 hours of manual reading every week',
      ],
      color: '#E8B84A', // Golden Yellow
      bgTint: '#E8B84A1A',
      previewType: 'pdf',
    },
    {
      id: 'voice',
      num: '03',
      badge: 'SPEECH AI',
      title: 'Voice Conversations',
      subtitle: 'Real-Time Audio Assistant',
      desc: 'Rehearse for oral exams or practice foreign language fluency with our ultra low-latency interactive voice assistant that speaks and listens in real time.',
      benefits: [
        'Ultra-low 28ms speech response latency',
        'Supports 30+ international languages & accents',
        'Simulates real professor oral exam questioning',
      ],
      color: '#B8A6D9', // Lavender Purple
      bgTint: '#B8A6D91A',
      previewType: 'voice',
    },
    {
      id: 'exams',
      num: '04',
      badge: 'EXAM PREPARATION',
      title: 'Adaptive Mock Exams',
      subtitle: 'Targeted Knowledge Gap Practice',
      desc: 'Generate full-length practice tests tailored specifically to your weakest knowledge areas to maximize test scores and eliminate exam stress.',
      benefits: [
        'Identifies knowledge gaps across course topics',
        'Generates instant detailed answer explanations',
        'Simulates real exam time constraints & scoring',
      ],
      color: '#78A88A', // Mint Green
      bgTint: '#78A88A1A',
      previewType: 'exam',
    },
  ];

  const currentFeat = features[activeTab];

  return (
    <section id="features" className="py-20 bg-[#ecebd9] text-[#263238] relative overflow-hidden">
      {/* Background Paper Grain Filter */}
      <div className="noise-overlay opacity-20 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <span className="bg-[#263238] text-[#FDEEC8] font-poppins text-xs font-black uppercase px-4 py-1.5 rounded-full border-2 border-[#263238] tracking-widest inline-block shadow-[2px_2px_0px_#263238]">
            ACADEMIC SUITE
          </span>
          <h2 className="font-roadrage text-6xl sm:text-7xl lg:text-[96px] leading-none tracking-wide text-[#263238]">
            Built for Academic Excellence
          </h2>
          <p className="font-poppins text-base sm:text-lg text-[#5F6B6D] font-semibold leading-relaxed max-w-2xl mx-auto">
            Experience our interactive tools designed to transform complex study materials into clear, intuitive mastery.
          </p>
        </div>

        {/* Feature Navigation Tabs Bar */}
        <div className="flex items-center justify-center flex-wrap gap-3 max-w-4xl mx-auto">
          {features.map((feat, index) => (
            <button
              key={feat.id}
              onClick={() => setActiveTab(index)}
              className={`font-poppins text-xs sm:text-sm font-black px-5 py-3 rounded-[16px] border-3 border-[#263238] transition-all cursor-pointer flex items-center gap-2.5 ${
                activeTab === index
                  ? 'bg-[#263238] text-[#FDEEC8] shadow-[4px_4px_0px_#263238] scale-105'
                  : 'bg-[#FAF5EB] text-[#263238] hover:bg-[#FAF5EB]/80 shadow-[2px_2px_0px_#263238]'
              }`}
            >
              <span className="font-roadrage text-lg opacity-80">{feat.num}</span>
              <span>{feat.title}</span>
            </button>
          ))}
        </div>

        {/* Interactive Main Showcase Stage Box */}
        <div 
          className="bg-[#FAF5EB] border-3 border-[#263238] shadow-[10px_10px_0px_#263238] rounded-[28px] p-6 sm:p-10 lg:p-12 relative overflow-hidden transition-all duration-500"
        >
          <div className="button-noise-overlay opacity-25 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Info Box (Span 6) */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span 
                  className="text-white font-poppins text-xs font-black uppercase px-3 py-1 rounded-full border-2 border-[#263238] shadow-[2px_2px_0px_#263238]"
                  style={{ backgroundColor: currentFeat.color }}
                >
                  {currentFeat.badge}
                </span>
                <span className="font-poppins text-xs font-extrabold text-[#5F6B6D] uppercase tracking-wider">
                  {currentFeat.subtitle}
                </span>
              </div>

              <div>
                <h3 className="font-roadrage text-4xl sm:text-5xl lg:text-6xl text-[#263238] leading-none mb-4">
                  {currentFeat.title}
                </h3>
                <p className="font-poppins text-base text-[#263238] font-semibold leading-relaxed">
                  {currentFeat.desc}
                </p>
              </div>

              {/* Benefits Bullet List */}
              <div className="space-y-3 pt-2">
                {currentFeat.benefits.map((b, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#437067] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 border border-[#263238]">
                      ✓
                    </div>
                    <span className="font-poppins text-sm font-semibold text-[#263238]">
                      {b}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive Mock Interface Preview (Span 6) */}
            <div className="lg:col-span-6">
              <div 
                className="border-3 border-[#263238] shadow-[6px_6px_0px_#263238] rounded-[24px] p-6 relative overflow-hidden transition-all duration-300"
                style={{ backgroundColor: currentFeat.color }}
              >
                <div className="button-noise-overlay opacity-30 pointer-events-none" />

                {/* Preview 1: Chat Socratic Mode */}
                {currentFeat.previewType === 'chat' && (
                  <div className="space-y-4 relative z-10">
                    <div className="flex items-center justify-between border-b-2 border-[#263238]/20 pb-3">
                      <div className="flex items-center gap-2">
                        <img src="/assets/logo.png" alt="Sage" className="w-7 h-7 object-contain" />
                        <span className="font-poppins text-xs font-bold text-[#263238]">Sage Socratic Tutor</span>
                      </div>
                      <span className="font-poppins text-[10px] font-black uppercase bg-[#263238] text-[#FDEEC8] px-2 py-0.5 rounded-md">Live Session</span>
                    </div>

                    <div className="bg-[#FAF5EB] border-2 border-[#263238] shadow-[3px_3px_0px_#263238] rounded-xl p-3.5 space-y-1">
                      <span className="font-poppins text-[10px] font-bold text-[#5F6B6D]">Sage AI Question:</span>
                      <p className="font-poppins text-xs sm:text-sm font-bold text-[#263238]">
                        "If temperature increases, what happens to the average kinetic energy of reactant molecules?"
                      </p>
                    </div>

                    <div className="bg-[#437067] text-white border-2 border-[#263238] shadow-[3px_3px_0px_#263238] rounded-xl p-3.5 space-y-1 text-right">
                      <span className="font-poppins text-[10px] font-bold text-white/70">Student Answer:</span>
                      <p className="font-poppins text-xs sm:text-sm font-semibold">
                        "The kinetic energy increases, leading to more frequent collisions!"
                      </p>
                    </div>

                    <div className="bg-[#FAF5EB] border-2 border-[#263238] shadow-[3px_3px_0px_#263238] rounded-xl p-3.5">
                      <p className="font-poppins text-xs font-bold text-[#437067]">
                        ✓ Exactly right! Now, how does that affect activation energy barriers?
                      </p>
                    </div>
                  </div>
                )}

                {/* Preview 2: Document Analysis Mode */}
                {currentFeat.previewType === 'pdf' && (
                  <div className="space-y-4 relative z-10">
                    <div className="bg-[#FAF5EB] border-2 border-[#263238] shadow-[3px_3px_0px_#263238] rounded-xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="bg-[#F7695F] text-white font-black text-xs px-2.5 py-1 rounded-md border border-[#263238]">PDF</div>
                        <div>
                          <p className="font-poppins text-xs font-extrabold text-[#263238]">Quantum_Physics_Ch4.pdf</p>
                          <p className="font-poppins text-[10px] font-semibold text-[#5F6B6D]">184 Pages • Analyzed in 2.4s</p>
                        </div>
                      </div>
                      <span className="font-poppins text-xs font-black text-[#437067]">100% Complete</span>
                    </div>

                    <div className="bg-[#FAF5EB] border-2 border-[#263238] shadow-[3px_3px_0px_#263238] rounded-xl p-4 space-y-2">
                      <h4 className="font-poppins text-xs font-black uppercase text-[#263238]">Extracted Core Theorems:</h4>
                      <div className="space-y-1.5">
                        <div className="bg-[#ecebd9] p-2 rounded-lg border border-[#263238] font-poppins text-xs font-semibold text-[#263238]">
                          1. Schrödinger Wave Equation Formulation
                        </div>
                        <div className="bg-[#ecebd9] p-2 rounded-lg border border-[#263238] font-poppins text-xs font-semibold text-[#263238]">
                          2. Heisenberg Uncertainty Principle Proof
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Preview 3: Voice AI Mode */}
                {currentFeat.previewType === 'voice' && (
                  <div className="space-y-4 relative z-10">
                    <div className="bg-[#FAF5EB] border-2 border-[#263238] shadow-[3px_3px_0px_#263238] rounded-xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#B8A6D9] border border-[#263238] flex items-center justify-center text-[#263238] shrink-0">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                          </svg>
                        </div>
                        <div>
                          <p className="font-poppins text-xs font-extrabold text-[#263238]">German Oral Exam Rehearsal</p>
                          <p className="font-poppins text-[10px] font-semibold text-[#5F6B6D]">Latency: 28ms • Active Speech</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-[#FAF5EB] border-2 border-[#263238] shadow-[3px_3px_0px_#263238] rounded-xl p-4 flex items-center justify-center gap-1.5 h-20">
                      <div className="w-1.5 bg-[#437067] h-6 animate-pulse" />
                      <div className="w-1.5 bg-[#437067] h-12 animate-pulse" style={{ animationDelay: '0.15s' }} />
                      <div className="w-1.5 bg-[#437067] h-8 animate-pulse" style={{ animationDelay: '0.3s' }} />
                      <div className="w-1.5 bg-[#437067] h-14 animate-pulse" style={{ animationDelay: '0.1s' }} />
                      <div className="w-1.5 bg-[#437067] h-5 animate-pulse" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                )}

                {/* Preview 4: Adaptive Mock Exam Mode */}
                {currentFeat.previewType === 'exam' && (
                  <div className="space-y-4 relative z-10">
                    <div className="bg-[#FAF5EB] border-2 border-[#263238] shadow-[3px_3px_0px_#263238] rounded-xl p-4 flex items-center justify-between">
                      <div>
                        <p className="font-poppins text-xs font-extrabold text-[#263238]">Organic Chemistry Mock Test</p>
                        <p className="font-poppins text-[10px] font-semibold text-[#5F6B6D]">20 Questions • Adaptive Difficulty</p>
                      </div>
                      <div className="bg-[#78A88A] text-white font-black text-xs px-2.5 py-1 rounded-md border border-[#263238]">
                        98% Score
                      </div>
                    </div>

                    <div className="bg-[#FAF5EB] border-2 border-[#263238] shadow-[3px_3px_0px_#263238] rounded-xl p-4 space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold text-[#263238]">
                        <span>Targeted Weak Spot Mastery</span>
                        <span>98%</span>
                      </div>
                      <div className="w-full bg-[#ecebd9] h-3 rounded-full border border-[#263238] overflow-hidden">
                        <div className="bg-[#437067] h-full w-[98%]" />
                      </div>
                    </div>
                  </div>
                )}

              </div>
            </div>

          </div>
        </div>

        {/* 4 Bottom Showcase Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, index) => (
            <button
              key={feat.id}
              onClick={() => setActiveTab(index)}
              className={`text-left border-3 border-[#263238] rounded-[22px] p-5 transition-all cursor-pointer relative overflow-hidden ${
                activeTab === index
                  ? 'shadow-[6px_6px_0px_#263238] -translate-y-1'
                  : 'shadow-[3px_3px_0px_#263238] opacity-80 hover:opacity-100 hover:shadow-[5px_5px_0px_#263238]'
              }`}
              style={{ backgroundColor: feat.color }}
            >
              <div className="button-noise-overlay opacity-30 pointer-events-none" />
              <div className="relative z-10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="bg-[#263238] text-[#FDEEC8] font-poppins text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
                    {feat.badge}
                  </span>
                  <span className="font-roadrage text-2xl text-[#263238]/60">{feat.num}</span>
                </div>
                <h4 className="font-roadrage text-2xl text-[#263238] leading-none">
                  {feat.title}
                </h4>
                <p className="font-poppins text-xs font-semibold text-[#263238]/90 line-clamp-2">
                  {feat.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
