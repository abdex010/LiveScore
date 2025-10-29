import React from 'react';

interface LeagueHeaderProps {
  country: string;
  leagueName: string;
}

const countryCodeMap: { [key: string]: string } = {
  'Morocco': 'MA',
  'Italy': 'IT',
  'England': 'GB',
  'Spain': 'ES',
  'Germany': 'DE',
  'France': 'FR',
  'Europe': 'EU',
};

const getCountryCode = (country: string) => {
    return countryCodeMap[country] || 'XX';
}

export const LeagueHeader: React.FC<LeagueHeaderProps> = ({ country, leagueName }) => {
  const countryCode = getCountryCode(country);
  const flagUrl = countryCode === 'EU' 
    ? `https://upload.wikimedia.org/wikipedia/commons/b/b7/Flag_of_Europe.svg`
    : `https://flagsapi.com/${countryCode}/flat/24.png`;

  return (
    <div className="p-3 flex items-center gap-3 border-b border-gray-100 bg-white rounded-t-lg">
      <img 
        src={flagUrl} 
        alt={country} 
        className="w-6 h-6 object-contain"
      />
      <div>
        <span className="font-bold text-sm">{country}</span>
        <span className="text-sm text-gray-500 ml-2">- {leagueName}</span>
      </div>
    </div>
  );
};