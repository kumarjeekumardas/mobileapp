import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "h-12 w-auto" }) => {
  return (
    <svg 
      viewBox="0 0 210 80" 
      className={className} 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* 
        SOW Logo Construction (Compacted)
        Colors: currentColor (Navy/White) and #84cc16 (Lime Green)
      */}

      {/* --- LETTER S --- */}
      {/* Top Bar (Shortened width) */}
      <path d="M45 20 H15 C5 20 5 35 15 35 H28" stroke="currentColor" strokeWidth="12" strokeLinecap="round" />
      {/* Bottom Bar */}
      <path d="M28 45 H15 C5 45 5 60 15 60 H45" stroke="currentColor" strokeWidth="12" strokeLinecap="round" />
      {/* Middle Curve Connector */}
      <path d="M28 35 C38 35 38 45 28 45" stroke="currentColor" strokeWidth="12" strokeLinecap="round" />


      {/* --- EYE & ARROW --- */}
      {/* Moved closer to S (x=30 instead of 35) */}
      <g transform="translate(28, 40)">
        {/* Eye Shape */}
        <path d="M-14 0 C-14 0 -7 -9 0 -9 C7 -9 14 0 14 0 C14 0 7 9 0 9 C-7 9 -14 0 -14 0 Z" fill="white" stroke="currentColor" strokeWidth="2.5"/>
        <circle cx="0" cy="0" r="4.5" fill="currentColor"/>
      </g>
      
      {/* Arrow Shaft (From Eye pupil to inside O) */}
      {/* Started at x=28, going to x=82 */}
      <line x1="28" y1="40" x2="82" y2="40" stroke="currentColor" strokeWidth="3.5" />
      {/* Arrow Head */}
      <path d="M74 34 L84 40 L74 46" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>


      {/* --- LETTER O (GEAR) --- */}
      {/* Moved closer (x=95 instead of 125) */}
      <g transform="translate(95, 40)">
         {/* Left Arc (Navy) */}
         <path d="M0 -24 A 24 24 0 0 0 0 24" stroke="currentColor" strokeWidth="12" fill="none" />
         
         {/* Right Arc (Green) */}
         <path d="M0 -24 A 24 24 0 0 1 0 24" stroke="#84cc16" strokeWidth="12" fill="none" />
         
         {/* Gear Icon (Navy) */}
         <g transform="scale(0.9)">
            <path d="M-12 -5 L-15 -5 L-16 -8 L-13 -11 L-11 -13 L-8 -16 L-5 -15 L-5 -12 L5 -12 L5 -15 L8 -16 L11 -13 L13 -11 L16 -8 L15 -5 L12 -5 L12 5 L15 5 L16 8 L13 11 L11 13 L8 16 L5 15 L5 12 L-5 12 L-5 15 L-8 16 L-11 13 L-13 11 L-16 8 L-15 5 L-12 5 Z" fill="currentColor"/>
            <circle r="5" fill="white"/>
         </g>
      </g>


      {/* --- LETTER W --- */}
      {/* Moved closer to O (x=130 instead of 170) */}
      <g transform="translate(130, 0)">
        {/* Left 'V' (Navy) */}
        {/* Adjusted coordinates to be tighter */}
        <path d="M5 20 L20 60 L35 20" stroke="currentColor" strokeWidth="12" strokeLinecap="butt" strokeLinejoin="round" fill="none"/>
        
        {/* Right 'V' (Green) */}
        {/* Overlapping the middle stroke slightly for continuity */}
        <path d="M35 20 L50 60 L65 20" stroke="#84cc16" strokeWidth="12" strokeLinecap="butt" strokeLinejoin="round" fill="none"/>
      </g>


      {/* --- PLANT --- */}
      {/* Growing from the top right of W (Moved to x=190) */}
      <g transform="translate(190, 20)">
         <path d="M0 0 Q5 -15 15 -10" stroke="#84cc16" strokeWidth="3" fill="none" />
         <path d="M15 -10 Q20 -20 5 -25 Q0 -20 0 0 Z" fill="#84cc16" />
         
         <path d="M0 0 Q-5 -15 -15 -10" stroke="#84cc16" strokeWidth="3" fill="none" />
         <path d="M-15 -10 Q-20 -20 -5 -25 Q0 -20 0 0 Z" fill="#84cc16" />
         
         {/* Stem Base */}
         <path d="M0 5 L0 0" stroke="#84cc16" strokeWidth="3" />
      </g>

    </svg>
  );
};