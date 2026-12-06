import React from 'react';

interface AdSenseBannerSlotProps {
  slotName?: string;
}

export const AdSenseBannerSlot: React.FC<AdSenseBannerSlotProps> = ({
  slotName = 'Sponsor Spotlight',
}) => {
  return (
    <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 my-8">
      <div className="w-full min-h-[84px] rounded-[24px] bg-[#faf5ee] border border-[rgba(42,26,18,0.1)] flex flex-col items-center justify-center p-4 text-center">
        <span className="text-[11px] uppercase tracking-[0.18em] text-[#5b4a3f] font-medium mb-1.5">
          Advertisement · {slotName}
        </span>
        <div className="w-full max-w-3xl h-10 rounded-xl bg-[#ece3d7] border border-[rgba(42,26,18,0.08)] flex items-center justify-center text-xs text-[#5b4a3f]">
          Google AdSense Auto-Placement Ready
        </div>
      </div>
    </div>
  );
};
