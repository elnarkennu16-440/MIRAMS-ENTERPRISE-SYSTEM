import React from 'react';

interface BrandLogoProps {
  className?: string;
  imgClassName?: string;
  showText?: boolean;
}

export default function BrandLogo({ className = "", imgClassName = "h-8 w-auto", showText = true }: BrandLogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none outline-none border-none ${className}`}>
      <img 
        src="/logo.png" 
        alt="MIRAMS Logo" 
        className={`object-contain transition-transform group-hover:scale-105 border-none outline-none ${imgClassName}`} 
      />
      {showText && (
        <div className="border-none outline-none">
          <span className="text-xl font-extrabold tracking-wider text-white block leading-none outline-none border-none">MIRAMS</span>
          <span className="text-[10px] font-semibold text-amber-500 uppercase tracking-widest block mt-0.5 outline-none border-none">Enterprise Systems</span>
        </div>
      )}
    </div>
  );
}