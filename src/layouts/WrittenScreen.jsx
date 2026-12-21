import React from "react";
import SetupTopBar from "../components/SetupTopBar";

export default function WrittenScreen({ goNext, goBack, selectedLanguage, selectedCountry }) {
  // Basic mapping logic for dictation based on selected country/language
  let dictationLocale = selectedLanguage;
  if (selectedCountry === "United Kingdom") dictationLocale = "English (United Kingdom)";
  else if (selectedCountry === "United States") dictationLocale = "English (United States)";
  else if (selectedLanguage === "English (UK)") dictationLocale = "English (United Kingdom)";

  let inputSource = "British";
  if (selectedCountry === "United States" || selectedLanguage === "English") inputSource = "U.S.";

  return (
    <div
      className="w-screen h-screen flex flex-col items-center justify-center relative overflow-hidden bg-cover bg-center select-none"
      style={{
        backgroundImage: "url('/icons/hello.webp')",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', Arial, sans-serif",
      }}
    >
      {/* Background Blur Overlay */}
      <div className="absolute inset-0 backdrop-blur-[60px] bg-black/10 z-0" />

      {/* Top Bar Indicators */}
      <SetupTopBar />

      {/* Main Card */}
      <div
        key="written-screen"
        className="w-[780px] h-[590px] bg-[#fbfbfd]/95 backdrop-blur-3xl rounded-[28px] shadow-[0_24px_70px_rgba(0,0,0,0.28)] border border-white/60 z-10 flex flex-col items-center pt-16 pb-8 px-10 relative overflow-hidden"
      >
        {/* Back Button */}
        <button
          onClick={goBack}
          className="absolute top-7 left-7 w-7 h-7 rounded-full flex items-center justify-center text-[#007AFF] hover:bg-black/5 active:scale-95 transition-all cursor-pointer"
          aria-label="Back"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        {/* Left-Aligned Content Block */}
        <div className="w-[460px] flex flex-col items-start">
          {/* Header Icon */}
          <div className="flex justify-start text-[#007AFF] mb-7">
            <svg width="86" height="86" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="2" y1="12" x2="22" y2="12"></line>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              <path d="M3.6 8.5h16.8"></path>
              <path d="M3.6 15.5h16.8"></path>
            </svg>
          </div>

          {/* Title & Description */}
          <h2 className="text-[17px] font-bold text-[#1d1d1f] mb-1.5 tracking-[-0.02em] text-left">
            Written and Spoken Languages
          </h2>
          <p className="text-[14px] text-[#6e6e73] text-left leading-[1.45] mb-6 max-w-[440px]">
            The following languages are commonly used in your region. You can set up your Mac to use these settings or customise them individually.
          </p>

          {/* Settings List */}
          <div className="flex flex-col gap-5 w-full mt-1">
            {/* Preferred Languages */}
            <div className="flex items-center gap-4">
              <div className="w-8 flex items-center justify-center text-[#007AFF] shrink-0">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                  <path d="M3.6 8.5h16.8"></path>
                  <path d="M3.6 15.5h16.8"></path>
                </svg>
              </div>
              <div className="text-left">
                <div className="text-[13px] font-bold text-[#1d1d1f] leading-tight">Preferred Languages</div>
                <div className="text-[13px] text-[#6e6e73] mt-0.5 leading-tight">{selectedLanguage}</div>
              </div>
            </div>

            {/* Input Sources */}
            <div className="flex items-center gap-4">
              <div className="w-8 flex items-center justify-center text-[#007AFF] shrink-0">
                <svg width="30" height="21" viewBox="0 0 24 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="1" width="22" height="14" rx="2.5"></rect>
                  <line x1="5" y1="5" x2="5.01" y2="5"></line>
                  <line x1="8.5" y1="5" x2="8.51" y2="5"></line>
                  <line x1="12" y1="5" x2="12.01" y2="5"></line>
                  <line x1="15.5" y1="5" x2="15.51" y2="5"></line>
                  <line x1="19" y1="5" x2="19.01" y2="5"></line>
                  <line x1="5" y1="8.2" x2="5.01" y2="8.2"></line>
                  <line x1="8.5" y1="8.2" x2="8.51" y2="8.2"></line>
                  <line x1="12" y1="8.2" x2="12.01" y2="8.2"></line>
                  <line x1="15.5" y1="8.2" x2="15.51" y2="8.2"></line>
                  <line x1="19" y1="8.2" x2="19.01" y2="8.2"></line>
                  <line x1="7.5" y1="11.5" x2="16.5" y2="11.5"></line>
                </svg>
              </div>
              <div className="text-left">
                <div className="text-[13px] font-bold text-[#1d1d1f] leading-tight">Input Sources</div>
                <div className="text-[13px] text-[#6e6e73] mt-0.5 leading-tight">{inputSource}</div>
              </div>
            </div>

            {/* Dictation */}
            <div className="flex items-center gap-4">
              <div className="w-8 flex items-center justify-center text-[#007AFF] shrink-0">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path>
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                  <line x1="12" y1="19" x2="12" y2="22"></line>
                  <line x1="8.5" y1="22" x2="15.5" y2="22"></line>
                </svg>
              </div>
              <div className="text-left">
                <div className="text-[13px] font-bold text-[#1d1d1f] leading-tight">Dictation</div>
                <div className="text-[13px] text-[#6e6e73] mt-0.5 leading-tight">{dictationLocale}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Buttons Container */}
        <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
          <button
            className="px-5 py-1.5 rounded-full bg-[#E5E5EA]/90 hover:bg-[#D1D1D6] active:bg-[#C7C7CC] text-[#1d1d1f] text-[13px] font-medium transition-all select-none shadow-sm cursor-pointer"
          >
            Customise Settings
          </button>

          <button
            onClick={goNext}
            className="px-6 py-1.5 rounded-full bg-[#E5E5EA]/90 hover:bg-[#D1D1D6] active:bg-[#C7C7CC] text-[#1d1d1f] text-[13px] font-medium transition-all select-none shadow-sm cursor-pointer"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}