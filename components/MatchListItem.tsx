import React from 'react';
import type { Match } from '../types';

interface MatchListItemProps {
  match: Match;
  onSelect: (match: Match) => void;
}

const TeamDisplay: React.FC<{ name: string; logoUrl: string }> = ({ name, logoUrl }) => (
  <div className="flex items-center gap-3 w-2/5 truncate">
    <img src={logoUrl} alt={`${name} logo`} className="w-6 h-6 rounded-full flex-shrink-0" />
    <span className="font-semibold text-sm sm:text-base truncate">{name}</span>
  </div>
);

export const MatchListItem: React.FC<MatchListItemProps> = ({ match, onSelect }) => {
  const { homeTeam, awayTeam, homeScore, awayScore, status, minute } = match;

  const getStatusElement = () => {
    if (status === 'LIVE') {
      return (
        <div className="flex flex-col items-center w-12 text-center">
          <div className="flex items-center gap-1.5 text-red-600">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
            </span>
            <span className="text-xs font-bold">{minute}'</span>
          </div>
        </div>
      );
    }
    return (
      <div className="flex flex-col items-center w-12 text-center">
        <span className="text-xs font-semibold text-gray-500">{status}</span>
      </div>
    );
  };

  return (
    <div
      onClick={() => onSelect(match)}
      className="bg-white hover:bg-gray-50 p-3 sm:p-4 flex items-center justify-between cursor-pointer transition-colors duration-200"
    >
      {getStatusElement()}
      <div className="flex-1 flex items-center justify-between ml-2 sm:ml-4">
          <div className="flex justify-end w-2/5">
             <TeamDisplay name={homeTeam.name} logoUrl={homeTeam.logoUrl} />
          </div>
          <div className="bg-gray-100 px-2 sm:px-3 py-1 rounded-md text-center mx-2">
            <span className="font-bold text-base sm:text-lg text-gray-800 tracking-wider">{homeScore} - {awayScore}</span>
          </div>
          <div className="flex justify-start w-2/5">
            <TeamDisplay name={awayTeam.name} logoUrl={awayTeam.logoUrl} />
          </div>
      </div>
    </div>
  );
};