'use client';
import { Badge } from '@/components/ui/badge';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal
} from 'lucide-react';
import { useState } from 'react';

const TournamentTable = ({ activeTab }: { activeTab: string }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 10;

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

  const pastTournaments = [
    {
      id: 1,
      name: 'Past Tournament 1',
      startDate: 'Jan 15, 2024',
      endDate: 'Jan 20, 2024',
      location: 'Dubai, UAE',
      winner: 'John Smith'
    },
    {
      id: 2,
      name: 'Past Tournament 2',
      startDate: 'Feb 05, 2024',
      endDate: 'Feb 10, 2024',
      location: 'London, UK',
      winner: 'Jane Doe'
    }
  ];

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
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

      <div className="mt-6 overflow-x-auto rounded-xl border border-gray-300 bg-white">
        <table className="min-w-full bg-white">
          <thead>
            <tr className="font-medium uppercase text-gray-400">
              {/* Conditionally render table headings */}
              {activeTab === 'current' ? (
                <>
                  <th className="p-4 text-left">#</th>
                  <th className="p-4 text-left">Name of Tournament</th>
                  <th className="p-4 text-left">Start Date</th>
                  <th className="p-4 text-left">End Date</th>
                  <th className="p-4 text-left">Location</th>
                  <th className="w-5 p-4 text-center">Status</th>
                  <th className="p-4 text-left"></th>
                </>
              ) : (
                <>
                  <th className="p-4 text-left">#</th>
                  <th className="p-4 text-left">Name of Tournament</th>
                  <th className="p-4 text-left">Start Date</th>
                  <th className="p-4 text-left">End Date</th>
                  <th className="p-4 text-left">Location</th>
                  <th className="p-4 text-left"></th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {/* Conditionally render table rows based on activeTab */}
            {activeTab === 'current'
              ? currentTournaments.map((tournament, index) => (
                  <tr key={tournament.id} className="border-t border-gray-300">
                    <td className="p-4 text-gray-400">{index + 1}</td>
                    <td className="p-4 text-gray-800">{tournament.name}</td>
                    <td className="p-4 text-gray-800">
                      {tournament.startDate}
                    </td>
                    <td className="p-4 text-gray-800">{tournament.endDate}</td>
                    <td className="p-4 text-gray-800">{tournament.location}</td>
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
                ))
              : pastTournaments.map((tournament, index) => (
                  <tr key={tournament.id} className="border-t border-gray-300">
                    <td className="p-4 text-gray-400">{index + 1}</td>
                    <td className="p-4 text-gray-800">{tournament.name}</td>
                    <td className="p-4 text-gray-800">
                      {tournament.startDate}
                    </td>
                    <td className="p-4 text-gray-800">{tournament.endDate}</td>
                    <td className="p-4 text-gray-800">{tournament.location}</td>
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
  );
};

export default TournamentTable;
