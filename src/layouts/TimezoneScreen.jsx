import React, { useState } from "react";
import SetupTopBar from "../components/SetupTopBar";

export default function TimezoneScreen({ goNext, goBack, selectedCountry }) {
  const [autoTimezone, setAutoTimezone] = useState(false);

  // Complete Timezone Map Options with approximate pin positions (% on map)
  const timezones = [
    { label: "London - United Kingdom", tz: "Europe/London", text: "British Summer Time", x: 47.2, y: 24.5 },
    { label: "New York - United States", tz: "America/New_York", text: "Eastern Daylight Time", x: 28.5, y: 31.5 },
    { label: "New Delhi - India", tz: "Asia/Kolkata", text: "India Standard Time", x: 69.5, y: 40.5 },
    { label: "Texas - United States", tz: "America/Chicago", text: "Central Daylight Time", x: 21.5, y: 38.0 },
    { label: "California - United States", tz: "America/Los_Angeles", text: "Pacific Daylight Time", x: 15.0, y: 34.0 },
    { label: "Seoul - South Korea", tz: "Asia/Seoul", text: "Korean Standard Time", x: 83.2, y: 33.5 },
    { label: "Beijing - China", tz: "Asia/Shanghai", text: "China Standard Time", x: 80.5, y: 32.0 },
    { label: "Tokyo - Japan", tz: "Asia/Tokyo", text: "Japan Standard Time", x: 86.2, y: 34.5 },
    { label: "Paris - France", tz: "Europe/Paris", text: "Central European Time", x: 49.0, y: 27.5 },
    { label: "Sydney - Australia", tz: "Australia/Sydney", text: "Australian Eastern Time", x: 87.5, y: 74.0 },
    { label: "Toronto - Canada", tz: "America/Toronto", text: "Eastern Daylight Time", x: 26.5, y: 29.0 }
  ];

  // Set default city text based on country initialization
  let initialLabel = "London - United Kingdom";
  if (selectedCountry === "United States") initialLabel = "New York - United States";
  else if (selectedCountry === "India") initialLabel = "New Delhi - India";
  else if (selectedCountry === "South Korea") initialLabel = "Seoul - South Korea";
  else if (selectedCountry === "China") initialLabel = "Beijing - China";

  const [selectedCity, setSelectedCity] = useState(initialLabel);

  // Derived Values from Selection
  const currentTZData = timezones.find((t) => t.label === selectedCity) || {
    label: selectedCity,
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
    text: "Local Time",
    x: 47.2,
    y: 24.5,
  };
  const defaultTimezone = currentTZData.text;
  const IanaTZ = currentTZData.tz;

  // Save changes locally over navigation
  const handleNext = () => {
    localStorage.setItem("setup_timezone", IanaTZ);
    goNext();
  };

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
        key="timezone-screen"
        className="w-[780px] h-[590px] bg-[#fbfbfd]/95 backdrop-blur-3xl rounded-[28px] shadow-[0_24px_70px_rgba(0,0,0,0.28)] border border-white/60 z-10 flex flex-col items-center pt-14 pb-8 px-10 relative overflow-hidden"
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

        {/* Title */}
        <div className="w-[620px] flex justify-start mb-4">
          <h2 className="text-[17px] font-bold text-[#1d1d1f] tracking-[-0.02em] text-left">
            Select Your Time Zone
          </h2>
        </div>

        {/* Description */}
        <p className="text-[12px] text-[#3a3a3c] text-center leading-[1.45] max-w-[540px] mb-3">
          To select a time zone, click the map near your location and choose a city from the Closest City menu.
          <br />
          You can also have the time zone change automatically, if possible, based on your current location.
        </p>

        {/* Auto Checkbox */}
        <label className="flex items-center gap-2 mb-3 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={autoTimezone}
            onChange={() => setAutoTimezone(!autoTimezone)}
            className="w-3.5 h-3.5 rounded-[3px] accent-[#007AFF] cursor-pointer"
          />
          <span className="text-[12.5px] text-[#1d1d1f] font-medium">
            Set time zone automatically using current location
          </span>
        </label>

        {/* Map Image Section (no scrollbar) */}
        <div className="-mx-6 w-[748px] h-[280px] relative flex items-center justify-center my-1 overflow-hidden">
          <div className="relative w-full h-full">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg"
              alt="World Map"
              className="w-full h-full object-fill opacity-30 select-none pointer-events-none"
              style={{ filter: "grayscale(100%)" }}
            />
            {/* Selected city blue dot */}
            <div
              className="absolute w-2.5 h-2.5 rounded-full bg-[#007AFF] ring-2 ring-white shadow-sm transition-all duration-200 pointer-events-none -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${currentTZData.x}%`, top: `${currentTZData.y}%` }}
            />
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="flex flex-col gap-2 mt-2 w-[380px]">
          <div className="flex items-center">
            <span className="w-[95px] text-right text-[12.5px] text-[#1d1d1f] font-medium mr-2.5">
              Time Zone:
            </span>
            <span className="text-[12.5px] text-[#6e6e73]">{defaultTimezone}</span>
          </div>

          <div className="flex items-center">
            <span className="w-[95px] text-right text-[12.5px] text-[#1d1d1f] font-medium mr-2.5">
              Closest City:
            </span>
            <div className="relative w-[245px]">
              <select
                className="w-full appearance-none bg-white border border-[#007AFF] rounded-[6px] pl-2.5 pr-7 py-0.5 text-[12.5px] text-[#1d1d1f] shadow-[0_0_0_2px_rgba(0,122,255,0.2)] focus:outline-none disabled:opacity-50"
                disabled={autoTimezone}
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
              >
                {timezones.map((tz) => (
                  <option key={tz.label} value={tz.label}>
                    {tz.label}
                  </option>
                ))}
              </select>
              <div className="absolute right-[3px] top-1/2 -translate-y-1/2 pointer-events-none bg-[#007AFF] rounded-[4px] w-[18px] h-[18px] flex items-center justify-center">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <div className="absolute bottom-6 right-6">
          <button
            onClick={handleNext}
            className="px-6 py-1.5 rounded-full bg-[#E5E5EA]/90 hover:bg-[#D1D1D6] active:bg-[#C7C7CC] text-[#1d1d1f] text-[13px] font-medium transition-all select-none shadow-sm cursor-pointer"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}