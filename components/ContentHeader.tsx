import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from './icons/ChevronIcons';
import { FilterIcon } from './icons/FilterIcons';


const FilterButton: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <button className="bg-white hover:bg-gray-100 border border-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-full text-sm transition-colors duration-200">
        {children}
    </button>
);


export const ContentHeader: React.FC = () => {
  return (
    <div className="mb-4">
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
                <button className="p-2 rounded-full hover:bg-gray-200 transition-colors">
                    <ChevronLeftIcon className="w-5 h-5" />
                </button>
                <div className="font-bold text-lg cursor-pointer">Aujourd'hui</div>
                <button className="p-2 rounded-full hover:bg-gray-200 transition-colors">
                    <ChevronRightIcon className="w-5 h-5" />
                </button>
            </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
            <FilterButton>En cours</FilterButton>
            <FilterButton>À la TV</FilterButton>
            <FilterButton>Par heure</FilterButton>
            <button className="bg-white hover:bg-gray-100 border border-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-full text-sm transition-colors duration-200 flex items-center gap-2">
                <FilterIcon className="w-4 h-4" />
                Filtres
            </button>
        </div>
    </div>
  );
};