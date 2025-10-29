export interface Team {
  name: string;
  logoUrl: string;
}

export interface Match {
  id: number;
  homeTeam: Team;
  awayTeam: Team;
  homeScore: number;
  awayScore: number;
  status: 'LIVE' | 'FT' | 'HT' | 'NS';
  minute: number | null;
  league: {
    name: string;
    country: string;
  };
}
