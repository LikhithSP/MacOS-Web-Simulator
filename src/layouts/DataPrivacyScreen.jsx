import React from 'react';
import SetupTopBar from '../components/SetupTopBar';

export default function DataPrivacyScreen({ goNext, goBack }) {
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
        key="dataprivacy-screen"
        className="w-[780px] h-[590px] bg-[#fbfbfd]/95 backdrop-blur-3xl rounded-[28px] shadow-[0_24px_70px_rgba(0,0,0,0.28)] border border-white/60 z-10 flex flex-col items-center pt-16 pb-8 px-10 relative overflow-hidden"
      >
        {/* Back Button */}
        <button
          onClick={goBack}
          className="absolute top-7 left-7 w-7 h-7 rounded-full flex items-center justify-center text-[#007AFF] hover:bg-black/5 active:scale-95 transition-all cursor-pointer z-20"
          aria-label="Back"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        {/* Centered Content Block */}
        <div className="w-[460px] flex flex-col items-start mt-1">
          {/* Data & Privacy Icon (centered above text like macOS) */}
          <div className="w-full flex justify-center mb-6">
            <svg width="86" height="86" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Right Person (lighter blue) */}
              <circle cx="52" cy="22" r="7.5" fill="#77A7F0" />
              <path
                d="M52 33C60.5 33 65 39.5 65 48V56C65 57.6569 63.6569 59 62 59H49V45.5L41.5 52.5C39.6 54.3 36.6 54.2 34.8 52.3C33.1 50.5 33.2 47.6 35 45.8L44.5 36.5C46.5 34.4 49.1 33 52 33Z"
                fill="#77A7F0"
              />
              {/* Left Person (darker blue) */}
              <circle cx="28" cy="22" r="7.5" fill="#0066FF" />
              <path
                d="M28 33C19.5 33 15 39.5 15 48V56C15 57.6569 16.3431 59 18 59H31V45.5L39.5 53C41.2 54.5 43.8 54.3 45.3 52.6C46.8 50.9 46.6 48.3 44.9 46.8L35.5 36.5C33.5 34.4 30.9 33 28 33Z"
                fill="#0066FF"
              />
            </svg>
          </div>

          {/* Title & Copy */}
          <div className="w-full text-left">
            <h2 className="text-[17px] font-bold text-[#1d1d1f] mb-1.5 tracking-[-0.02em]">
              Data &amp; Privacy
            </h2>

            <p className="text-[14px] text-[#6e6e73] leading-[1.45] mb-4">
              This icon appears when an Apple feature asks to use your personal information.
            </p>

            <p className="text-[14px] text-[#6e6e73] leading-[1.45] mb-4">
              You won&apos;t see this with every feature since Apple collects this information only when needed to enable features, secure our services or personalise your experience.
            </p>

            <p className="text-[14px] text-[#6e6e73] leading-[1.45] mb-5">
              Apple believes privacy is a fundamental human right, so every Apple product is designed to minimise the collection and use of your data, use on-device processing whenever possible, and provide transparency and control over your information.
            </p>

            <button
              type="button"
              className="flex items-center text-[#007AFF] cursor-pointer hover:underline text-[13px] font-medium"
            >
              <svg className="mr-1.5" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM13 17H11V11H13V17ZM12 9C11.45 9 11 8.55 11 8C11 7.45 11.45 7 12 7C12.55 7 13 7.45 13 8C13 8.55 12.55 9 12 9Z"></path>
              </svg>
              Learn More...
            </button>
          </div>
        </div>

        {/* Bottom Button */}
        <div className="absolute bottom-6 right-6">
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
