import React from 'react';

interface AdSenseBannerSlotProps {
  slotName?: string;
}

export const AdSenseBannerSlot: React.FC<AdSenseBannerSlotProps> = ({
  slotName = 'Sponsor Spotlight',
}) => {
  return (
    <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 my-8">
      <div className="w-full min-h-[84px] rounded-xl bg-[#ffffff] border border-[rgba(16,41,26,0.12)] flex flex-col items-center justify-center p-4 text-center">
        <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#6a7a6f] font-medium mb-1.5">
          ADVERTISEMENT · {slotName}
        </span>
        <div className="w-full max-w-3xl h-10 rounded-md bg-[#f6f7f4] border border-[rgba(16,41,26,0.08)] flex items-center justify-center text-xs text-[#4a5a4f] font-mono">
          Google AdSense Auto-Placement Ready
        </div>
      </div>
    </div>
  );
};
