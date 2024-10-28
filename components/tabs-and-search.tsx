'use client';
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';
import { useRef, useState } from 'react';
import CreateTournamentModal from './modal/create-tournament-modal';
import TournamentTable from './tables/tournament-tables';

const TabsAndSearch = () => {
  const [activeTab, setActiveTab] = useState('current');
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const toggleSearch = () => {
    setSearchActive((prev) => !prev);
    setSearchText('');

    // Focus on the search input when search is activated
    if (!searchActive) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 0);
    }
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="items-center justify-between md:flex">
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
        <div className="mb-3 flex items-center space-x-4 md:mb-0">
          {searchActive && (
            <input
              ref={searchInputRef}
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
                ? 'bg-maroon text-white'
                : 'bg-transparent text-gray-500'
            }`}
          >
            {searchActive ? <X /> : <Search />}
          </button>
          <Button onClick={openModal} className="bg-maroon text-white">
            Create new tournament
          </Button>
        </div>
      </div>

      {/* Modal */}
      <CreateTournamentModal
        isModalOpen={isModalOpen}
        closeModal={closeModal}
      />

      {/* Pass activeTab to the TournamentTable component */}
      <TournamentTable activeTab={activeTab} searchText={searchText} />
    </div>
  );
};

export default TabsAndSearch;
