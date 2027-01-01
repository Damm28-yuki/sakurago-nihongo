import React from 'react';

interface HankoStampProps {
  text?: string;
  size?: number;
  className?: string;
  animate?: boolean;
}

export const HankoStamp: React.FC<HankoStampProps> = ({
  text = '合格',
  size = 86,
  className = '',
  animate = true,
}) => {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-full border-[3.5px] border-[#E03E52] bg-[#FFF5F6]/90 text-[#E03E52] font-jp font-extrabold select-none ${
        animate ? 'animate-stamp' : ''
      } ${className}`}
      style={{
        width: size,
        height: size,
        boxShadow: 'inset 0 0 0 2px rgba(224,62,82,0.28)',
      }}
      aria-label={`Stempel ${text}`}
    >
      <div className="flex flex-col items-center justify-center leading-none border border-[#E03E52]/50 rounded-full w-[84%] h-[84%]">
        <span style={{ fontSize: size * 0.31, letterSpacing: '-0.02em' }}>{text}</span>
        <span style={{ fontSize: size * 0.12 }} className="mt-0.5 font-bold opacity-85">
          さくらGO
        </span>
      </div>
    </div>
  );
};
