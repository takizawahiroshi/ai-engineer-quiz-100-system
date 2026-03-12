import React from 'react';

export const TrophyIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9a9 9 0 00-9 9h27a9 9 0 00-9-9zM16.5 8.25a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM12 2.25v6" />
  </svg>
);
