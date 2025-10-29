
import React from 'react';

export const SoccerBallIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M12 2a5 5 0 0 0-5 5v0a5 5 0 0 0 5 5v0a5 5 0 0 0 5-5v0a5 5 0 0 0-5-5"></path>
    <path d="M12 22a5 5 0 0 0 5-5v0a5 5 0 0 0-5-5v0a5 5 0 0 0-5 5v0a5 5 0 0 0 5 5"></path>
    <path d="M22 12a5 5 0 0 0-5-5v0a5 5 0 0 0-5 5v0a5 5 0 0 0 5 5v0a5 5 0 0 0 5-5"></path>
    <path d="M2 12a5 5 0 0 0 5 5v0a5 5 0 0 0 5-5v0a5 5 0 0 0-5-5v0a5 5 0 0 0-5 5"></path>
  </svg>
);
