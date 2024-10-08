'use client';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Search,
  X
} from 'lucide-react';
import { useState } from 'react';

interface SuperAdminTableProps {
  onInviteClick: () => void;
}

const SuperAdminTable = ({ onInviteClick }: SuperAdminTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const totalPages = 10;

  const toggleSearch = () => {
    setSearchActive(!searchActive);
    setSearchText('');
  };

  const currentTournaments = [
    {
      id: 1,
      name: 'CHI AL SHAQAB Presented by Longines',
      startDate: 'Sep 01, 2024',
      endDate: 'Sep 14, 2024',
      location: 'Doha, Qatar',
      status: 'Active'
    },
    {
      id: 2,
      name: 'CHI AL SHAQAB Presented by Longines',
      startDate: 'Oct 02, 2024',
      endDate: 'Oct 04, 2024',
      location: 'Doha, Qatar',
      status: 'Scheduled'
    }
  ];

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <div>
      <div className="my-6 flex items-center justify-between">
        <p className="text-xl font-normal text-black">Super Admins</p>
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
          <Button onClick={onInviteClick} className="bg-red-600 text-white">
            Invite New
          </Button>
        </div>
      </div>
      <div className="rounded-xl bg-white p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1">
              <button
                onClick={() => setCurrentPage(1)}
                disabled={currentPage === 1}
                className={`rounded-full text-gray-600 ${
                  currentPage === 1 ? 'opacity-50' : ''
                }`}
              >
                <ChevronFirst className="size-5" />
              </button>
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className={`rounded-full text-gray-600 ${
                  currentPage === 1 ? 'opacity-50' : ''
                }`}
              >
                <ChevronLeft className="size-5" />
              </button>
              <div className="rounded-full bg-pink-100 px-4 py-2 text-gray-800">
                {currentPage}
              </div>
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className={`rounded-full text-gray-600 ${
                  currentPage === totalPages ? 'opacity-50' : ''
                }`}
              >
                <ChevronRight className="size-5" />
              </button>
              <button
                onClick={() => setCurrentPage(totalPages)}
                disabled={currentPage === totalPages}
                className={`rounded-full text-gray-600 ${
                  currentPage === totalPages ? 'opacity-50' : ''
                }`}
              >
                <ChevronLast className="size-5" />
              </button>
            </div>
          </div>
          <p className="text-black">1-10 of 10</p>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-gray-300 bg-white">
          <table className="min-w-full bg-white">
            <thead>
              <tr className="font-medium uppercase text-gray-400">
                <th className="p-4 text-left">
                  <Checkbox />
                </th>
                <th className="p-4 text-left">Full Name</th>
                <th className="p-4 text-left">Email Address</th>
                <th className="p-4 text-left">Created on</th>
                <th className="w-32 p-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {currentTournaments.map((tournament, index) => (
                <tr key={tournament.id} className="border-t border-gray-300">
                  <td className="p-4 text-gray-400">
                    <Checkbox />
                  </td>
                  <td className="p-4 text-gray-800">{tournament.name}</td>
                  <td className="p-4 text-gray-800">{tournament.startDate}</td>
                  <td className="p-4 text-gray-800">{tournament.endDate}</td>
                  <td className="p-3">
                    {tournament.status === 'Active' ? (
                      <Badge className="bg-teal-100 px-9 py-2 text-base font-normal text-teal-700">
                        Active
                      </Badge>
                    ) : (
                      <Badge className="bg-yellow-100 px-5 py-2 text-base font-normal text-yellow-700">
                        Scheduled
                      </Badge>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    <button className="text-gray-600">
                      <MoreHorizontal className="size-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminTable;
