import React, { useState, useRef, useEffect } from 'react';
import ReactDOM from 'react-dom';

export default function CustomSelect({ label, value, options, onChange, name }) {
  const [isOpen, setIsOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 0 });
  const buttonRef = useRef(null);

  const updateCoords = () => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setCoords({
        top: rect.bottom + 8,
        left: rect.left,
        width: rect.width,
      });
    }
  };

  useEffect(() => {
    if (isOpen) {
      updateCoords();
      const handleReposition = () => updateCoords();
      window.addEventListener('resize', handleReposition);
      window.addEventListener('scroll', handleReposition, true);
      return () => {
        window.removeEventListener('resize', handleReposition);
        window.removeEventListener('scroll', handleReposition, true);
      };
    }
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        buttonRef.current &&
        !buttonRef.current.contains(e.target) &&
        !e.target.closest('.custom-select-portal-menu')
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (optionValue) => {
    onChange({ target: { name, value: optionValue } });
    setIsOpen(false);
  };

  return (
    <div className="w-full relative">
      {label && (
        <label className="block font-poppins text-xs font-extrabold text-[#263238] uppercase mb-1.5">
          {label}
        </label>
      )}

      {/* Select Trigger Box */}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => {
          updateCoords();
          setIsOpen(!isOpen);
        }}
        className="w-full px-4 py-3 bg-white border-3 border-[#263238] rounded-[16px] font-poppins font-semibold text-sm sm:text-base text-[#263238] focus:outline-none shadow-[3px_3px_0px_#263238] flex items-center justify-between cursor-pointer hover:bg-[#FAF5EB] transition-colors relative z-10"
      >
        <span className="truncate pr-2">{value}</span>
        <div className={`w-6 h-6 rounded-lg bg-[#437067] text-white border border-[#263238] flex items-center justify-center shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {/* Render Dropdown Menu via React Portal into document.body to prevent clipping & merging */}
      {isOpen &&
        ReactDOM.createPortal(
          <div
            className="custom-select-portal-menu fixed bg-[#FAF5EB] border-3 border-[#263238] shadow-[8px_8px_0px_#263238] rounded-[20px] z-[9999] overflow-hidden animate-scale-up"
            style={{
              top: `${coords.top}px`,
              left: `${coords.left}px`,
              width: `${coords.width}px`,
            }}
          >
            <div className="button-noise-overlay opacity-15 pointer-events-none" />

            {/* Inner Scrollable List (Padding-Right insets scrollbar 100% inside card) */}
            <div className="p-2 space-y-1.5 max-h-48 overflow-y-auto custom-scrollbar pr-3 bg-[#FAF5EB] relative z-10">
              {options.map((opt) => {
                const optVal = typeof opt === 'object' ? opt.value : opt;
                const optLabel = typeof opt === 'object' ? opt.label : opt;
                const isSelected = value === optVal;

                return (
                  <div
                    key={optVal}
                    onClick={() => handleSelect(optVal)}
                    className={`px-3 py-2.5 rounded-[12px] font-poppins text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-between relative z-10 ${
                      isSelected
                        ? 'bg-[#E8B84A] text-[#263238] border-2 border-[#263238] shadow-[2px_2px_0px_#263238] font-black'
                        : 'bg-[#FAF5EB] text-[#263238] hover:bg-[#ecebd9] font-bold border-2 border-transparent hover:border-[#263238]'
                    }`}
                  >
                    <span className="truncate pr-2">{optLabel}</span>
                    {isSelected && (
                      <span className="w-4 h-4 rounded-full bg-[#263238] text-[#FDEEC8] flex items-center justify-center text-[10px] font-bold shrink-0">
                        ✓
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
