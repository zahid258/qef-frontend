'use client';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useState } from 'react';

type AccreditationTableProps = {
  onStatusClick: (status: string) => void;
  activeTab: string;
};

const AccreditationTable = ({
  onStatusClick,
  activeTab
}: AccreditationTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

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

  const totalPages = Math.ceil(staticTournaments.length / pageSize);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const TABLE_HEADERS = [
    { key: 'Name of Tournament', align: 'text-left' },
    { key: 'Start Date', align: 'text-center' },
    { key: 'End Date', align: 'text-center' },
    { key: 'Location', align: 'text-center' },
    { key: 'Status', align: 'text-center', width: 'w-5' }
  ];

  // Filter tournaments to display based on pagination and activeTab condition
  const tournamentsToDisplay = staticTournaments
    .filter(
      (tournament) =>
        (activeTab === 'All Tournaments' && tournament.status) ||
        (activeTab && tournament.status === 'Scheduled')
    )
    .slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div>
      <div className="min-h-screen rounded-xl bg-charcoal p-5">
        {/* Pagination Controls */}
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
            Page {currentPage} of {totalPages}
          </p>
        </div>

        {/* Table */}
        <div className="mt-6 min-h-screen rounded-xl border border-gray-300">
          <div className="h-full rounded-xl bg-charcoal p-0">
            <table className="h-full w-full bg-charcoal">
              <thead>
                <tr className="uppercase text-gray-400">
                  {TABLE_HEADERS.map((header, index) => (
                    <th
                      key={index}
                      className={`border-b p-3 font-normal ${header.align} ${
                        header.width || ''
                      }`}
                    >
                      {header.key}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tournamentsToDisplay.map((tournament) => (
                  <tr
                    onClick={() => onStatusClick(tournament.status)}
                    key={tournament.id}
                    className="border-b border-gray-300 hover:bg-gray-100"
                  >
                    <td className="cursor-pointer p-4 text-gray-800">
                      {tournament.name}
                    </td>
                    <td className="p-4 text-center text-gray-800">
                      {tournament.startDate}
                    </td>
                    <td className="p-4 text-center text-gray-800">
                      {tournament.endDate}
                    </td>
                    <td className="p-4 text-center text-gray-800">
                      {tournament.location}
                    </td>
                    <td className="p-3 text-center">
                      {tournament.status === 'Active' ? (
                        <span className="inline-block min-w-[100px] rounded-xl border  border-[#3EAA9C] bg-[#4DD4C340] px-3 py-1 text-[14px] font-normal text-[#3EAA9C]">
                          Active
                        </span>
                      ) : tournament.status === 'Scheduled' ? (
                        <span className="inline-block min-w-[100px] rounded-xl border border-[#A67712] bg-lightYellow px-3 py-1 text-[14px] font-normal text-gold">
                          Scheduled
                        </span>
                      ) : (
                        <span className="inline-block min-w-[100px] rounded-xl border border-black bg-gray-100 px-3 py-1 text-[14px] font-normal text-black">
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
    </div>
  );
};

export default AccreditationTable;
