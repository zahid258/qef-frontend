'use client';
import { Search, X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useRef, useState } from 'react';
import { CustomUser } from '@/auth.config';
import { Button } from '@/components/ui/button';
import { hasPermission } from '@/utils/hasPermission';
import CreateTournamentModal from './modal/create-tournament-modal';
import TournamentTable from './tables/tournament-tables';

const TabsAndSearch = () => {
  const [searchActive, setSearchActive] = useState(false);
  const [activeTab, setActiveTab] = useState('current');
  const [searchText, setSearchText] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const permissions = user?.permissions;

  const searchInputRef = useRef<HTMLInputElement>(null);

  const toggleSearch = () => {
    setSearchActive((prev) => !prev);
    setSearchText('');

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
    <div className="min-w-screen ">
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
          <div className="flex items-center space-x-4">
            {searchActive && (
              <input
                ref={searchInputRef}
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="rounded-lg border border-gray-300 bg-white p-2.5 text-xs text-black outline-none md:p-[0.4rem] md:text-sm"
                placeholder="Search"
              />
            )}
            <button
              onClick={toggleSearch}
              className={`rounded-lg p-1.5 ${
                searchActive
                  ? 'bg-maroon text-white'
                  : 'bg-transparent text-gray-500'
              }`}
            >
              {searchActive ? <X /> : <Search />}
            </button>
          </div>

          {hasPermission(permissions, ['Create Tournament']) && (
            <Button
              onClick={openModal}
              className="bg-maroon text-white hover:bg-darkmaroon"
            >
              Create new tournament
            </Button>
          )}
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
