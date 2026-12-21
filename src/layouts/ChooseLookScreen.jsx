import React, { useState } from "react";
import SetupTopBar from "../components/SetupTopBar";
import { useAppStore } from "../store/Appstore";

function MiniWindow({ dark, half }) {
  return (
    <div
      className={`h-[72%] rounded-[4px] overflow-hidden shadow-sm border flex ${
        half ? "w-full rounded-none border-0" : "w-[74%]"
      } ${
        dark
          ? "bg-[#1e1e1e] border-white/10"
          : "bg-white border-black/10"
      }`}
    >
      {/* Sidebar */}
      <div
        className={`w-[30%] h-full border-r p-1 flex flex-col gap-1 ${
          dark
            ? "bg-[#2a2a2c] border-white/10"
            : "bg-[#f2f2f7] border-black/10"
        }`}
      >
        <div className="flex items-center gap-[2px]">
          <span className="w-[4px] h-[4px] rounded-full bg-[#ff5f57]" />
          <span className="w-[4px] h-[4px] rounded-full bg-[#febc2e]" />
          <span className="w-[4px] h-[4px] rounded-full bg-[#28c840]" />
        </div>
        <div className={`h-[3px] w-3/4 rounded-full mt-1 ${dark ? "bg-white/20" : "bg-black/15"}`} />
        <div className={`h-[3px] w-1/2 rounded-full ${dark ? "bg-white/10" : "bg-black/10"}`} />
      </div>
      {/* Content */}
      <div className="flex-1 h-full p-1">
        <div className={`h-[3px] w-2/3 rounded-full mt-2 ${dark ? "bg-white/15" : "bg-black/10"}`} />
      </div>
    </div>
  );
}

function MiniDock({ dark }) {
  return (
    <div
      className={`h-[12px] px-1.5 rounded-[4px] flex items-center gap-[3px] backdrop-blur-md border ${
        dark
          ? "bg-black/45 border-white/15"
          : "bg-white/55 border-white/60"
      }`}
    >
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <span
          key={i}
          className={`w-[7px] h-[7px] rounded-[2px] ${
            dark ? "bg-white/25" : "bg-white/80"
          }`}
        />
      ))}
    </div>
  );
}

function LookPreview({ mode }) {
  const isDark = mode === "dark";

  if (mode === "auto") {
    return (
      <div className="w-full h-full flex overflow-hidden rounded-[8px] relative">
        {/* Left: Light */}
        <div
          className="w-1/2 h-full flex flex-col justify-between items-start relative overflow-hidden border-r border-white/70"
          style={{
            background: "linear-gradient(180deg, #b8c9bf 0%, #8eb0bf 48%, #3c7ea6 100%)",
          }}
        >
          <div className="w-full h-[8px] bg-white/55 flex items-center px-1.5">
            <span className="w-[3px] h-[3px] rounded-full bg-black/70" />
          </div>
          <div className="w-full flex-1 flex items-center justify-end pl-3">
            <MiniWindow dark={false} half />
          </div>
          <div className="w-full pb-[4px] pl-3 flex justify-end overflow-hidden">
            <MiniDock dark={false} />
          </div>
        </div>

        {/* Right: Dark */}
        <div
          className="w-1/2 h-full flex flex-col justify-between items-end relative overflow-hidden"
          style={{
            background: "linear-gradient(180deg, #b5bc9f 0%, #6d92a4 48%, #2e6786 100%)",
          }}
        >
          <div className="w-full h-[8px] bg-black/45 flex items-center px-1.5">
            <span className="w-[3px] h-[3px] rounded-full bg-white/80" />
          </div>
          <div className="w-full flex-1 flex items-center justify-start pr-3">
            <MiniWindow dark half />
          </div>
          <div className="w-full pb-[4px] pr-3 flex justify-start overflow-hidden">
            <MiniDock dark />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full h-full flex flex-col justify-between items-center overflow-hidden rounded-[8px]"
      style={{
        background: isDark
          ? "linear-gradient(180deg, #b5bc9f 0%, #6d92a4 48%, #2e6786 100%)"
          : "linear-gradient(180deg, #b8c9bf 0%, #8eb0bf 48%, #3c7ea6 100%)",
      }}
    >
      <div
        className={`w-full h-[8px] flex items-center px-1.5 ${
          isDark ? "bg-black/45" : "bg-white/55"
        }`}
      >
        <span
          className={`w-[3px] h-[3px] rounded-full ${
            isDark ? "bg-white/80" : "bg-black/70"
          }`}
        />
      </div>
      <div className="w-full flex-1 flex items-center justify-center">
        <MiniWindow dark={isDark} />
      </div>
      <div className="pb-[4px]">
        <MiniDock dark={isDark} />
      </div>
    </div>
  );
}

export default function ChooseLookScreen({ goNext, goBack }) {
  const [selectedLook, setSelectedLook] = useState("auto");

  const applyLook = (look) => {
    setSelectedLook(look);
    const shouldBeDark =
      look === "dark"
        ? true
        : look === "auto"
          ? window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false
          : false;
    localStorage.setItem("os_dark_mode", String(shouldBeDark));
    localStorage.setItem("setup_appearance", look);
    useAppStore.setState({ isDarkMode: shouldBeDark });
  };

  const handleContinue = () => {
    applyLook(selectedLook);
    goNext(selectedLook);
  };

  const options = [
    { id: "light", label: "Light" },
    { id: "auto", label: "Auto" },
    { id: "dark", label: "Dark" },
  ];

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
      <div className="w-[780px] h-[590px] bg-[#fbfbfd]/95 backdrop-blur-3xl rounded-[28px] shadow-[0_24px_70px_rgba(0,0,0,0.28)] border border-white/60 z-10 flex flex-col items-center pt-16 pb-8 px-14 relative overflow-hidden">
        {/* Back Button */}
        <button
          onClick={goBack}
          className="absolute top-7 left-7 w-7 h-7 rounded-full flex items-center justify-center text-[#007AFF] hover:bg-black/5 active:scale-95 transition-all cursor-pointer"
          aria-label="Back"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        {/* Text Header */}
        <div className="w-[628px] text-left mb-12">
          <h2 className="text-[17px] font-bold text-[#1d1d1f] tracking-[-0.02em] mb-1.5">
            Choose Your Look
          </h2>
          <p className="text-[14px] text-[#6e6e73] leading-[1.45] mb-4 max-w-[490px]">
            Select an appearance and see how the Dock, menus, buttons and windows adjust depending on which one you choose.
          </p>
          <p className="text-[14px] text-[#6e6e73] leading-[1.45]">
            You can change this later in System Settings.
          </p>
        </div>

        {/* Appearance Options */}
        <div className="flex items-start justify-center gap-5 w-full">
          {options.map((option) => {
            const isSelected = selectedLook === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => applyLook(option.id)}
                className="flex flex-col items-center gap-2.5 group cursor-pointer focus:outline-none"
              >
                <div
                  className={`w-[196px] h-[132px] rounded-[11px] p-[2px] transition-all ${
                    isSelected
                      ? "bg-[#007AFF] shadow-[0_0_0_2px_rgba(0,122,255,0.28)]"
                      : "bg-transparent hover:bg-black/10"
                  }`}
                >
                  <LookPreview mode={option.id} />
                </div>
                <span
                  className={`text-[12px] ${
                    isSelected
                      ? "font-medium text-[#1d1d1f]"
                      : "font-normal text-[#3a3a3c]"
                  }`}
                >
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Continue Button */}
        <div className="absolute bottom-6 right-6">
          <button
            onClick={handleContinue}
            className="px-6 py-1.5 rounded-full text-[13px] font-medium bg-[#E5E5EA]/90 hover:bg-[#D1D1D6] active:bg-[#C7C7CC] text-[#1d1d1f] transition-all select-none shadow-sm cursor-pointer"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
