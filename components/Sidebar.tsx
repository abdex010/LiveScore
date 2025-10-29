import React from 'react';
import { SoccerBallIcon } from './icons/SoccerBallIcon';
import { PremierLeagueIcon, LaLigaIcon, SerieAIcon } from './icons/LeagueIcons';

const SidebarLink: React.FC<{
  children: React.ReactNode;
  icon: React.ReactNode;
  active?: boolean;
}> = ({ children, icon, active }) => (
  <a
    href="#"
    className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors ${
      active
        ? 'bg-emerald-50 text-emerald-700 font-semibold'
        : 'text-gray-600 hover:bg-gray-100'
    }`}
  >
    {icon}
    <span className="text-sm">{children}</span>
  </a>
);

export const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 p-4 flex-col hidden lg:flex">
      <div className="flex items-center gap-2 mb-8 px-2">
        <SoccerBallIcon className="w-8 h-8 text-emerald-600" />
        <h1 className="text-xl font-bold text-gray-800">MatchFeed</h1>
      </div>
      <nav className="flex flex-col gap-2">
        <h2 className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">Compétitions</h2>
        <SidebarLink icon={<PremierLeagueIcon className="w-5 h-5" />} active>Premier League</SidebarLink>
        <SidebarLink icon={<LaLigaIcon className="w-5 h-5" />}>La Liga</SidebarLink>
        <SidebarLink icon={<SerieAIcon className="w-5 h-5" />}>Serie A</SidebarLink>
      </nav>
    </aside>
  );
};
