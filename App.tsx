import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { ContentHeader } from './components/ContentHeader';
import { LeagueTable } from './components/LeagueTable';
import { MatchSummaryModal } from './components/MatchSummaryModal';
import { getMatchSummary } from './services/geminiService';
import type { Match } from './types';

// In a real app, this data would come from an API
const allMatches: Match[] = [
    {
        id: 1,
        homeTeam: { name: 'Manchester United', logoUrl: 'https://ssl.gstatic.com/onebox/media/sports/logos/udQ6ns69DZGDXpYxmfHmEA_48x48.png' },
        awayTeam: { name: 'Arsenal', logoUrl: 'https://ssl.gstatic.com/onebox/media/sports/logos/4us2nCgl6kgZc0t3hpW75Q_48x48.png' },
        homeScore: 2,
        awayScore: 1,
        status: 'FT',
        minute: null,
        league: { name: 'Premier League', country: 'England' }
    },
    {
        id: 2,
        homeTeam: { name: 'Liverpool', logoUrl: 'https://ssl.gstatic.com/onebox/media/sports/logos/0iZm6UuY0AMWEo2L7evdrw_48x48.png' },
        awayTeam: { name: 'Manchester City', logoUrl: 'https://ssl.gstatic.com/onebox/media/sports/logos/z44l-a0W1v5FmgP1MTCqCQ_48x48.png' },
        homeScore: 3,
        awayScore: 3,
        status: 'LIVE',
        minute: 78,
        league: { name: 'Premier League', country: 'England' }
    },
    {
        id: 3,
        homeTeam: { name: 'Real Madrid', logoUrl: 'https://ssl.gstatic.com/onebox/media/sports/logos/Th4fAVAZeCJWRcKoLW7kAw_48x48.png' },
        awayTeam: { name: 'FC Barcelona', logoUrl: 'https://ssl.gstatic.com/onebox/media/sports/logos/paYnEE8hcrP96neHRNofhQ_48x48.png' },
        homeScore: 3,
        awayScore: 2,
        status: 'FT',
        minute: null,
        league: { name: 'La Liga', country: 'Spain' }
    },
     {
        id: 4,
        homeTeam: { name: 'Juventus', logoUrl: 'https://ssl.gstatic.com/onebox/media/sports/logos/6lal-0xwWOFs_oM4B2a2kQ_48x48.png' },
        awayTeam: { name: 'AC Milan', logoUrl: 'https://ssl.gstatic.com/onebox/media/sports/logos/VoKsJ6DRslA-qgNj-Lw-2Q_48x48.png' },
        homeScore: 0,
        awayScore: 0,
        status: 'HT',
        minute: 45,
        league: { name: 'Serie A', country: 'Italy' }
    }
];


const App: React.FC = () => {
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [summary, setSummary] = useState('');
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);

  const handleSelectMatch = async (match: Match) => {
    setSelectedMatch(match);
    setIsLoadingSummary(true);
    setSummary('');
    try {
      const result = await getMatchSummary(match);
      setSummary(result);
    } catch (error) {
      console.error(error);
      setSummary('Failed to load summary.');
    } finally {
      setIsLoadingSummary(false);
    }
  };

  const handleCloseModal = () => {
    setSelectedMatch(null);
    setSummary('');
  };

  const groupedMatches = useMemo(() => {
    return allMatches.reduce((acc, match) => {
      const key = `${match.league.country}-${match.league.name}`;
      if (!acc[key]) {
        acc[key] = {
          country: match.league.country,
          leagueName: match.league.name,
          matches: [],
        };
      }
      acc[key].matches.push(match);
      return acc;
    }, {} as Record<string, { country: string; leagueName: string; matches: Match[] }>);
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen flex">
      <Sidebar />
      <main className="flex-1 p-6 overflow-y-auto">
        <ContentHeader />
        <div>
          {Object.values(groupedMatches).map(group => (
            <LeagueTable
              key={`${group.country}-${group.leagueName}`}
              country={group.country}
              leagueName={group.leagueName}
              matches={group.matches}
              onSelectMatch={handleSelectMatch}
            />
          ))}
        </div>
      </main>
      {selectedMatch && (
        <MatchSummaryModal
          match={selectedMatch}
          summary={summary}
          onClose={handleCloseModal}
          isLoading={isLoadingSummary}
        />
      )}
    </div>
  );
};

export default App;
