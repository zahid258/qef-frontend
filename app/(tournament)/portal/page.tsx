'use client';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Banner from '@/public/login-banner.jpeg';
import Logo from '@/public/logo.svg';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  Menu,
  MoreHorizontal,
  Search,
  X
} from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

const TournamentPortal = () => {
  const [activeTab, setActiveTab] = useState('current');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const totalPages = 10;

  const tournaments = [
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
    // Add more tournament data here
  ];

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const toggleSearch = () => {
    setSearchActive(!searchActive);
    setSearchText(''); // clear search text when search bar is toggled
  };

  return (
    <div
      className="h-screen bg-cover bg-center p-6"
      style={{
        backgroundImage: `url(${Banner.src})`
      }}
    >
      <div className="h-full rounded-xl bg-white/50 p-10 backdrop-blur-md">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Image src={Logo} alt="Logo" className="size-20" />
            <h1 className="text-2xl font-semibold text-gray-800">
              Tournament Management Portal
            </h1>
          </div>
          <div className="">
            <div className="flex items-center space-x-2">
              <div className="text-sm text-gray-600">
                <p>John Doe (Super Admin)</p>
                <p>September 02, 2024 1:45 PM</p>
              </div>
              <Menu className="size-5 text-black" />
            </div>
          </div>
        </div>

        {/* Tabs and Search */}
        <div className="flex items-center justify-between">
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
            <Button className="bg-red-600 text-white">
              Create new tournament
            </Button>
          </div>
        </div>

        <div className="rounded-xl bg-white p-5">
          {/* Table */}
          <div className="flex items-center justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1">
                {/* First Page Button */}
                <button
                  onClick={() => setCurrentPage(1)}
                  disabled={currentPage === 1}
                  className={`rounded-full text-gray-600 ${
                    currentPage === 1 ? 'opacity-50' : ''
                  }`}
                >
                  <ChevronFirst className="size-5" />
                </button>
                {/* Previous Page Button */}
                <button
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                  className={`rounded-full text-gray-600 ${
                    currentPage === 1 ? 'opacity-50' : ''
                  }`}
                >
                  <ChevronLeft className="size-5" />
                </button>
                {/* Page Number */}
                <div className="rounded-full bg-pink-100 px-4 py-2 text-gray-800">
                  {currentPage}
                </div>
                {/* Next Page Button */}
                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className={`rounded-full text-gray-600 ${
                    currentPage === totalPages ? 'opacity-50' : ''
                  }`}
                >
                  <ChevronRight className="size-5" />
                </button>
                {/* Last Page Button */}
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
                  <th className="p-4 text-left">#</th>
                  <th className="p-4 text-left">Name of Tournament</th>
                  <th className="p-4 text-left">Start Date</th>
                  <th className="p-4 text-left">End Date</th>
                  <th className="p-4 text-left">Location</th>
                  <th className="p-4 text-left">Status</th>
                  <th className="p-4 text-left"></th>
                </tr>
              </thead>
              <tbody>
                {tournaments.map((tournament, index) => (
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
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TournamentPortal;
