'use client';
import BadgeContainer from '@/components/badge-container';
import PrintMultipleTable from '@/components/tables/print-multiple-table';
import { useTournament } from '@/context/TournamentContext';
import { IUserResponse } from '@/interface/users/mutliUsers';
import { useGetAllBadgeTemplates } from '@/react-query/hooks/badges/useGetBadgeTemplates';
import { useState } from 'react';

// const defaultUser: IUser = {
//   userId: 'default-id',
//   regNumber: 'REG123',
//   firstName: 'John',
//   lastName: 'Doe'
// };

const PrintMultipleBadges = () => {
  const [showBadgeContainer, setShowBadgeContainer] = useState(true);
  const [selectedUser, setSelectedUser] = useState<IUserResponse | null>();

  const { tournamentId } = useTournament();

  const {
    data: templates,
    error,
    isLoading
  } = useGetAllBadgeTemplates(tournamentId);

  const handleUserClick = (user: IUserResponse) => {
    setSelectedUser(user);
    setShowBadgeContainer(true);
  };

  const handleCloseBadgeContainer = () => {
    setShowBadgeContainer(false);
    setSelectedUser(null);
  };

  return (
    <div className="flex h-screen w-full flex-grow space-x-4 ps-6">
      <div className="flex-grow">
        <h1 className="text-xl font-semibold text-gray-900">
          Print Multiple User Badges
        </h1>

        {/* Dropdown */}
        <div className="mb-5">
          <label className="mb-1 block text-sm text-gray-400">
            Badge Configuration
          </label>
          <select className="w-full rounded-lg border border-gray-300 bg-charcoal p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-300">
            {templates?.templates.map((template, index) => (
              <option key={index} value={template.template_name}>
                {template.template_name}
              </option>
            ))}
          </select>
        </div>
        <PrintMultipleTable onRowClick={handleUserClick} />
      </div>

      {/* Conditionally render BadgeContainer based on state */}
      {showBadgeContainer && selectedUser && (
        <BadgeContainer
          onClose={handleCloseBadgeContainer}
          user={selectedUser}
        />
      )}
    </div>
  );
};

export default PrintMultipleBadges;
