import React from 'react';
import type { Match } from '../types';
import { LeagueHeader } from './LeagueHeader';
import { MatchListItem } from './MatchListItem';

interface LeagueTableProps {
  leagueName: string;
  country: string;
  matches: Match[];
  onSelectMatch: (match: Match) => void;
}

export const LeagueTable: React.FC<LeagueTableProps> = ({ leagueName, country, matches, onSelectMatch }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
      <LeagueHeader country={country} leagueName={leagueName} />
      <div>
        {matches.map((match, index) => (
          <div key={match.id} className={index < matches.length - 1 ? 'border-b border-gray-100' : ''}>
            <MatchListItem match={match} onSelect={onSelectMatch} />
          </div>
        ))}
      </div>
    </div>
  );
};
