'use client';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  Search,
  X
} from 'lucide-react';
import { useState } from 'react';

type AccreditationTableProps = {
  onStatusClick: () => void;
};

const AccreditationTable = ({ onStatusClick }: AccreditationTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const totalPages = 1;

  const staticTournaments = [
    {
      id: 1,
      name: 'Longines League of Nations - Barcelona',
      startDate: 'Oct 03, 2024',
      endDate: 'Oct 06, 2024',
      location: 'Barcelona, Spain',
      status: 'Scheduled'
    },
    {
      id: 2,
      name: 'CHI AL SHAQAB Presented by Longines',
      startDate: 'Sep 30, 2024',
      endDate: 'Oct 03, 2024',
      location: 'Doha, Qatar',
      status: 'Scheduled'
    },
    {
      id: 3,
      name: 'Equestrian - Paralympic Games Paris 2024',
      startDate: 'Sep 29, 2024',
      endDate: 'Oct 02, 2024',
      location: 'Paris, France',
      status: 'Active'
    },
    {
      id: 4,
      name: 'Longines League of Nations - Florida',
      startDate: 'Mar 19, 2024',
      endDate: 'Mar 23, 2024',
      location: 'Florida, USA',
      status: 'Completed'
    },
    {
      id: 5,
      name: 'Longines League of Nations - Abu Dhabi',
      startDate: 'Feb 08, 2024',
      endDate: 'Feb 11, 2024',
      location: 'Abu Dhabi, UAE',
      status: 'Completed'
    }
  ];

  const toggleSearch = () => {
    setSearchActive(!searchActive);
    setSearchText('');
    setCurrentPage(1);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <div>
      <div className="my-6 flex flex-col justify-between md:flex-row md:items-center">
        <p className="text-xl font-normal text-black">Registered Tournaments</p>
        <div className="flex items-center space-x-4">
          {searchActive && (
            <input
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
                ? 'bg-red-600 text-white'
                : 'bg-transparent text-gray-500'
            }`}
          >
            {searchActive ? <X /> : <Search />}
          </button>
        </div>
      </div>
      <div className="rounded-xl bg-white p-5">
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
          <p className="text-black">
            {currentPage}-{totalPages} of {totalPages}
          </p>
        </div>

        <div className="mt-6 overflow-x-auto rounded-xl border border-gray-300 bg-white">
          <table className="min-w-full bg-white">
            <thead>
              <tr className="font-medium uppercase text-gray-400">
                <th className="p-4 text-left">#</th>
                <th className="p-4 text-left">Name of Tournament</th>
                <th className="p-4 text-left">Start Date</th>
                <th className="p-4 text-left">End Date</th>
                <th className="p-4 text-left">Location</th>
                <th className="w-5 p-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {staticTournaments.map((tournament, index) => (
                <tr
                  onClick={onStatusClick}
                  key={tournament.id}
                  className="border-t border-gray-300 hover:bg-gray-100"
                >
                  <td className="p-4 text-gray-400">{index + 1}</td>
                  <td className="cursor-pointer p-4 text-gray-800">
                    {tournament.name}
                  </td>
                  <td className="p-4 text-gray-800">{tournament.startDate}</td>
                  <td className="p-4 text-gray-800">{tournament.endDate}</td>
                  <td className="p-4 text-gray-800">{tournament.location}</td>
                  <td className="p-3 text-center">
                    {tournament.status === 'Active' ? (
                      <span className="inline-block rounded-lg bg-green-100 px-5 py-2 text-base font-normal text-green-700">
                        Active
                      </span>
                    ) : tournament.status === 'Scheduled' ? (
                      <span className="inline-block rounded-lg bg-yellow-100 px-5 py-2 text-base font-normal text-yellow-700">
                        Scheduled
                      </span>
                    ) : (
                      <span className="inline-block rounded-lg bg-gray-100 px-5 py-2 text-base font-normal text-gray-700">
                        Completed
                      </span>
                    )}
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

export default AccreditationTable;
