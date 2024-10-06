'use client';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Banner from '@/public/login-banner.jpeg'; // adjust this path if the image is located elsewhere
import { useState } from 'react';

const TournamentPortal = () => {
  const [activeTab, setActiveTab] = useState('current');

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

  return (
    <div
      className="h-screen bg-cover bg-center p-6"
      style={{
        backgroundImage: `url(${Banner.src})`
      }}
    >
      <div className="h-full rounded-xl bg-white/50 p-10">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-gray-800">
            Tournament Management Portal
          </h1>
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-600">
              <p>John Doe (Super Admin)</p>
              <p>September 02, 2024 1:45 PM</p>
            </div>
            <Button className="bg-red-600 text-white">
              Create new tournament
            </Button>
          </div>
        </div>

        {/* Tabs */}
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

        <div className="rounded-xl bg-white p-5">
          {/* Table */}
          <div className="flex items-center justify-between">
            <div></div>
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
                  <tr key={tournament.id} className="border-t">
                    <td className="p-4 text-gray-400">{index + 1}</td>
                    <td className="p-4 text-gray-800">{tournament.name}</td>
                    <td className="p-4 text-gray-800">
                      {tournament.startDate}
                    </td>
                    <td className="p-4 text-gray-800">{tournament.endDate}</td>
                    <td className="p-4 text-gray-800">{tournament.location}</td>
                    <td className="p-4">
                      {tournament.status === 'Active' ? (
                        <Badge className="bg-teal-100 text-teal-700">
                          Active
                        </Badge>
                      ) : (
                        <Badge className="bg-yellow-100 text-yellow-700">
                          Scheduled
                        </Badge>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      <button className="text-gray-600">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="currentColor"
                          className="h-6 w-6"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6.75 12a.75.75 0 01.75-.75h9.75a.75.75 0 110 1.5H7.5a.75.75 0 01-.75-.75zM6.75 15.75a.75.75 0 01.75-.75h9.75a.75.75 0 110 1.5H7.5a.75.75 0 01-.75-.75zM6.75 8.25a.75.75 0 01.75-.75h9.75a.75.75 0 110 1.5H7.5a.75.75 0 01-.75-.75z"
                          />
                        </svg>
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
