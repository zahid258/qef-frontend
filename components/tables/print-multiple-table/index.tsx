'use client';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  MinusCircle
} from 'lucide-react';
import React from 'react';
import { IUserResponse } from '@/interface/users/mutliUsers';

interface PrintMultipleTableProps {
  supervisor?: boolean;
  users: IUserResponse[];
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  onRowClick: (user: IUserResponse) => void;
  onRemoveUser: (userId: string) => void;
}

const PrintMultipleTable: React.FC<PrintMultipleTableProps> = ({
  users,
  currentPage,
  setCurrentPage,
  onRowClick,
  onRemoveUser,
  supervisor
}) => {
  const itemsPerPage = 10;
  const totalPages = Math.ceil(users.length / itemsPerPage);
  const usersToDisplay = users.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  return (
    <div className="min-h-[84vh] rounded-lg bg-charcoal p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1">
          <button
            onClick={() => setCurrentPage(1)}
            disabled={currentPage === 1}
            className="rounded-full text-gray-600"
          >
            <ChevronFirst />
          </button>
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className="rounded-full text-gray-600"
          >
            <ChevronLeft />
          </button>
          <div className="rounded-full bg-pink-100 px-4 py-2 text-gray-800">
            {currentPage}
          </div>
          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className="rounded-full text-gray-600"
          >
            <ChevronRight />
          </button>
          <button
            onClick={() => setCurrentPage(totalPages)}
            disabled={currentPage === totalPages}
            className="rounded-full text-gray-600"
          >
            <ChevronLast />
          </button>
        </div>
        <p className="text-black">
          {currentPage} / {totalPages} ({users.length} users)
        </p>
      </div>

      <div className="mt-6 rounded-xl border border-gray-300 bg-charcoal">
        <table className="min-w-full bg-charcoal">
          <thead>
            <tr className="border-b uppercase text-gray-400">
              <th className="p-3 text-left font-normal">
                {supervisor ? 'full name' : 'Registration ID & Name'}
              </th>
              <th className="p-3 text-center font-normal">Print Count</th>
              <th className="p-3 text-right font-normal" />
            </tr>
          </thead>
          <tbody>
            {usersToDisplay.length === 0 ? (
              <tr>
                <td colSpan={3} className="p-4 text-center text-gray-400">
                  No available users.
                </td>
              </tr>
            ) : (
              usersToDisplay.map((user) => (
                <tr
                  key={user.userId as React.Key}
                  className="border-t border-gray-300 hover:cursor-pointer hover:bg-gray-100"
                >
                  <td
                    className="p-4 text-gray-800"
                    onClick={() => onRowClick(user)}
                  >
                    <div>{user.regNumber}</div>
                    <div>{user.name}</div>
                  </td>
                  <td className="p-4 text-center text-black">
                    {user.printCount}
                  </td>
                  <td className="p-4 text-center">
                    <MinusCircle
                      className="bg-red-500 cursor-pointer rounded-full text-white"
                      onClick={() => onRemoveUser(String(user.userId))}
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PrintMultipleTable;
