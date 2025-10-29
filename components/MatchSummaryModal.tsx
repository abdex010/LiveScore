import React from 'react';
import type { Match } from '../types';
import { LoadingSpinner } from './LoadingSpinner';

interface MatchSummaryModalProps {
  match: Match;
  summary: string;
  onClose: () => void;
  isLoading: boolean;
}

const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
);


export const MatchSummaryModal: React.FC<MatchSummaryModalProps> = ({ match, summary, onClose, isLoading }) => {
  const { homeTeam, awayTeam, homeScore, awayScore } = match;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="p-4 sm:p-6 border-b border-gray-200 relative">
            <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 flex-1 justify-start truncate">
                    <img src={homeTeam.logoUrl} alt={homeTeam.name} className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"/>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 truncate">{homeTeam.name}</h3>
                </div>
                <div className="bg-gray-100 px-4 py-2 rounded-lg">
                    <p className="text-2xl sm:text-3xl font-black text-gray-900">{homeScore} - {awayScore}</p>
                </div>
                 <div className="flex items-center gap-3 flex-1 justify-end truncate">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 truncate">{awayTeam.name}</h3>
                    <img src={awayTeam.logoUrl} alt={awayTeam.name} className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"/>
                </div>
            </div>
            <button
                onClick={onClose}
                className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Close"
            >
                <CloseIcon className="w-6 h-6" />
            </button>
        </header>
        
        <div className="p-4 sm:p-6 overflow-y-auto">
          <h4 className="text-lg font-bold text-emerald-600 mb-4">Match Summary</h4>
          {isLoading ? (
            <div className="flex justify-center items-center py-10">
              <LoadingSpinner />
            </div>
          ) : (
            <article className="prose prose-sm sm:prose-base max-w-none prose-p:text-gray-600 prose-strong:text-gray-900">
              {summary.split('\n\n').map((paragraph, index) => (
                <p key={index} dangerouslySetInnerHTML={{ __html: paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
              ))}
            </article>
          )}
        </div>
      </div>
    </div>
  );
};