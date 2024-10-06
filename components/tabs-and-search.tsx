'use client';
import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import TournamentTable from './tables/tournament-tables';

const TabsAndSearch = () => {
  const [activeTab, setActiveTab] = useState('current');
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');

  const toggleSearch = () => {
    setSearchActive(!searchActive);
    setSearchText('');
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="my-6 flex space-x-6">
          <button
            onClick={() => setActiveTab('current')}
            className={`rounded-xl p-3 ${
              activeTab === 'current' ? 'bg-white' : 'bg-transparent'
            } text-sm font-normal text-gray-800`}
          >
            Current Tournaments
          </button>
          <button
            onClick={() => setActiveTab('past')}
            className={`rounded-xl p-3 ${
              activeTab === 'past' ? 'bg-white' : 'bg-transparent'
            } text-sm font-normal text-gray-800`}
          >
            Past Tournaments
          </button>
        </div>
        <div className="flex items-center space-x-4">
          {searchActive && (
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="rounded-lg border border-gray-300 bg-white p-2.5 text-sm text-black outline-none"
              placeholder="Search"
            />
          )}
          <button
            onClick={toggleSearch}
            className={`rounded-lg p-2 ${
              searchActive
                ? 'bg-red-600 text-white'
                : 'bg-transparent text-gray-500'
            }`}
          >
            {searchActive ? <X /> : <Search />}
          </button>
          <Button className="bg-red-600 text-white">
            Create new tournament
          </Button>
        </div>
      </div>

      {/* Pass activeTab to the TournamentTable component */}
      <TournamentTable activeTab={activeTab} />
    </div>
  );
};

export default TabsAndSearch;
