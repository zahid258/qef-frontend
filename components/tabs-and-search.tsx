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
  const [activeTab, setActiveTab] = useState('current');
  const [searchText, setSearchText] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const permissions = user?.permissions;

  const searchInputRef = useRef<HTMLInputElement>(null);

  // const toggleSearch = () => {
  //   setSearchActive((prev) => !prev);
  //   setSearchText('');

  //   // Focus on the search input when search is activated
  //   if (!searchActive) {
  //     setTimeout(() => {
  //       searchInputRef.current?.focus();
  //     }, 0);
  //   }
  // };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="min-w-screen min-h-screen">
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
          <div className="relative flex items-center">
            <Search className="absolute left-3 text-gray-300" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search"
              className="w-32 rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-8 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-maroon"
            />
            {searchText && (
              <button
                onClick={() => setSearchText('')}
                className="absolute right-3 text-gray-500"
              >
                <X />
              </button>
            )}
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
