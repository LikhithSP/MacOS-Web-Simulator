import React, { useState, useEffect } from 'react';
import SetupTopBar from '../components/SetupTopBar';

const avatars = [
  { id: 'panda', image: '/icons/panda.png', bg: 'bg-[#92e482]', color: '#92e482' },
  { id: 'cow', image: '/icons/cow-face.png', bg: 'bg-[#f4ac84]', color: '#f4ac84' },
  { id: 'chicken', image: '/icons/chicken.png', bg: 'bg-[#e49ca4]', color: '#e49ca4' },
  { id: 'fox', image: '/icons/fox.png', bg: 'bg-[#c4a4f4]', color: '#c4a4f4' },
  { id: 'owl', image: '/icons/owl.png', bg: 'bg-[#84c4f4]', color: '#84c4f4' }
];

export default function CreateAccountScreen({ goNext, goBack }) {
  const [selectedAvatar, setSelectedAvatar] = useState(avatars[0]);
  const [fullName, setFullName] = useState('');
  const [accountName, setAccountName] = useState('');
  const [password, setPassword] = useState('');
  const [verify, setVerify] = useState('');
  const [hint, setHint] = useState('');
  const [allowReset, setAllowReset] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  // Auto-fill account name from full name
  useEffect(() => {
    if (!accountName && fullName) {
      setAccountName(fullName.toLowerCase().replace(/\s+/g, ''));
    }
  }, [fullName, accountName]);

  const handleFullNameChange = (e) => {
    setFullName(e.target.value);
    setAccountName(e.target.value.toLowerCase().replace(/\s+/g, ''));
  };

  const canContinue = fullName && accountName && password && password === verify;

  const handleContinue = () => {
    if (!canContinue) return;
    setIsCreating(true);

    let photoUrl = "";

    if (selectedAvatar.image) {
      photoUrl = selectedAvatar.image;
    } else {
      const canvas = document.createElement('canvas');
      canvas.width = 120;
      canvas.height = 120;
      const ctx = canvas.getContext('2d');

      let bgColor = '#92e482';
      if (selectedAvatar.id === 'cow') bgColor = '#f4ac84';
      if (selectedAvatar.id === 'chicken') bgColor = '#e49ca4';
      if (selectedAvatar.id === 'fox') bgColor = '#c4a4f4';
      if (selectedAvatar.id === 'owl') bgColor = '#84c4f4';

      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.arc(60, 60, 60, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = '70px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(selectedAvatar.emoji, 60, 65);

      photoUrl = canvas.toDataURL();
    }

    localStorage.setItem('lock_username', fullName);
    localStorage.setItem('lock_password', password);
    localStorage.setItem('lock_profile_photo', photoUrl);
    localStorage.setItem('lock_profile_bg', selectedAvatar.color || '');
    localStorage.setItem('setup_completed', 'true');

    setTimeout(() => {
      goNext();
    }, 1500);
  };

  return (
    <div
      className="w-screen h-screen flex flex-col items-center justify-center relative overflow-hidden bg-cover bg-center select-none"
      style={{
        backgroundImage: "url('/icons/hello.webp')",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', Arial, sans-serif",
      }}
    >
      <div className="absolute inset-0 backdrop-blur-[60px] bg-black/10 z-0" />

      {/* Top Bar Indicators */}
      <SetupTopBar />

      <div
        key="createaccount-screen"
        className="w-[780px] h-[590px] bg-[#fbfbfd]/95 backdrop-blur-3xl rounded-[28px] shadow-[0_24px_70px_rgba(0,0,0,0.28)] border border-white/60 z-10 flex flex-col items-center pt-16 pb-8 px-10 relative overflow-hidden"
      >
        <button
          onClick={goBack}
          disabled={isCreating}
          className="absolute top-7 left-7 w-7 h-7 rounded-full flex items-center justify-center text-[#007AFF] hover:bg-black/5 active:scale-95 transition-all cursor-pointer z-20 disabled:opacity-50"
          aria-label="Back"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        {/* Centered Form Column */}
        <div className="w-[460px] text-left">
          <h2 className="text-[17px] font-bold text-[#1d1d1f] mb-1 tracking-[-0.02em]">
            Create a Mac Account
          </h2>
          <p className="text-[14px] text-[#6e6e73] leading-[1.4] mb-7">
            The password you create here will be used to log in to this Mac.
          </p>

          {/* Avatar Selector */}
          <div className="flex items-center gap-5 mb-6">
            <div className="w-[52px] h-[52px] rounded-full bg-[#a8a8ad] flex items-center justify-center text-[#3a3a3c] cursor-pointer shrink-0">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </div>

            {avatars.map((avatar) => (
              <div
                key={avatar.id}
                onClick={() => setSelectedAvatar(avatar)}
                className={`w-[52px] h-[52px] rounded-full flex items-center justify-center text-2xl cursor-pointer transition-all overflow-hidden shrink-0 ${avatar.bg} ${
                  selectedAvatar.id === avatar.id ? 'ring-[3px] ring-[#007AFF] ring-offset-2 ring-offset-[#fbfbfd]' : ''
                }`}
              >
                {avatar.image ? (
                  <img src={avatar.image} alt={avatar.id} className="w-9 h-9 object-contain" />
                ) : (
                  avatar.emoji
                )}
              </div>
            ))}
          </div>

          {/* Form Fields */}
          <div className="flex flex-col gap-[9px] w-full">
            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={handleFullNameChange}
              className="w-full bg-white/70 border border-black/[0.06] rounded-[8px] px-3 py-[5px] text-[13px] text-[#1d1d1f] placeholder:text-[#b0b0b5] shadow-[inset_0_1px_1px_rgba(0,0,0,0.02)] focus:outline-none focus:bg-white focus:border-[#007AFF] focus:ring-2 focus:ring-[#007AFF]/20"
            />

            <div>
              <input
                type="text"
                placeholder="Account Name"
                value={accountName}
                onChange={(e) => setAccountName(e.target.value)}
                className="w-full bg-white/70 border border-black/[0.06] rounded-[8px] px-3 py-[5px] text-[13px] text-[#1d1d1f] placeholder:text-[#b0b0b5] shadow-[inset_0_1px_1px_rgba(0,0,0,0.02)] focus:outline-none focus:bg-white focus:border-[#007AFF] focus:ring-2 focus:ring-[#007AFF]/20"
              />
              <p className="text-[11px] text-[#86868b] mt-1">This will be the name of your home folder.</p>
            </div>

            <div className="flex gap-2.5 mt-1">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="flex-1 bg-white/70 border border-black/[0.06] rounded-[8px] px-3 py-[5px] text-[13px] text-[#1d1d1f] placeholder:text-[#b0b0b5] shadow-[inset_0_1px_1px_rgba(0,0,0,0.02)] focus:outline-none focus:bg-white focus:border-[#007AFF] focus:ring-2 focus:ring-[#007AFF]/20"
              />
              <input
                type="password"
                placeholder="Verify"
                value={verify}
                onChange={(e) => setVerify(e.target.value)}
                className="flex-1 bg-white/70 border border-black/[0.06] rounded-[8px] px-3 py-[5px] text-[13px] text-[#1d1d1f] placeholder:text-[#b0b0b5] shadow-[inset_0_1px_1px_rgba(0,0,0,0.02)] focus:outline-none focus:bg-white focus:border-[#007AFF] focus:ring-2 focus:ring-[#007AFF]/20"
              />
            </div>

            <input
              type="text"
              placeholder="Hint (Optional)"
              value={hint}
              onChange={(e) => setHint(e.target.value)}
              className="w-full bg-white/70 border border-black/[0.06] rounded-[8px] px-3 py-[5px] text-[13px] text-[#1d1d1f] placeholder:text-[#b0b0b5] shadow-[inset_0_1px_1px_rgba(0,0,0,0.02)] focus:outline-none focus:bg-white focus:border-[#007AFF] focus:ring-2 focus:ring-[#007AFF]/20"
            />

            <label htmlFor="allow-reset" className="flex items-start gap-2.5 mt-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                id="allow-reset"
                checked={allowReset}
                onChange={(e) => setAllowReset(e.target.checked)}
                className="w-3.5 h-3.5 mt-[2px] shrink-0 rounded-[3px] accent-[#007AFF] cursor-pointer"
              />
              <span className="text-[12px] text-[#3a3a3c] leading-[1.35]">
                Allow computer account password to be reset with your Apple Account. You must sign in with your Apple Account in the next step to use this feature.
              </span>
            </label>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center z-10">
          <div className="flex items-center text-[12.5px] text-[#86868b] h-[30px]">
            {isCreating && (
              <>
                <svg className="animate-spin mr-2 h-4 w-4 text-[#86868b]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creating account...
              </>
            )}
          </div>

          <button
            onClick={handleContinue}
            disabled={!canContinue || isCreating}
            className={`px-6 py-1.5 rounded-full text-[13px] font-medium transition-all select-none shadow-sm ${
              !canContinue || isCreating
                ? 'bg-[#E5E5EA]/70 text-[#8e8e93] cursor-default'
                : 'bg-[#E5E5EA]/90 hover:bg-[#D1D1D6] active:bg-[#C7C7CC] text-[#1d1d1f] cursor-pointer'
            }`}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
