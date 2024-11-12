'use client';
import BadgeContainer from '@/components/badge-container';
import PrintMultipleTable from '@/components/tables/print-multiple-table';
import { IUserResponse } from '@/interface/users/mutliUsers';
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
            <option value="A4">A4</option>
            <option value="A5">A5</option>
            <option value="A6">A6</option>
            <option value="A7">A7</option>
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
