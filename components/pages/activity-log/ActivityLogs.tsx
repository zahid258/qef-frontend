/* eslint-disable max-lines */
'use client';
import { Search, X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import React, { useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import ActivityLogTable from '@/components/tables/activity-log-table';
import { Button } from '@/components/ui/button';
import { useTournament } from '@/context/TournamentContext';
import { useExportActivityLogs } from '@/react-query/hooks/activityLogs/useExportActivityLogs';
import ActivityLog from './activity-log-details';

const ActivityLogs = () => {
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [selectedActivityLog, setSelectedActivityLog] = useState<any>(null);

  const { tournamentId } = useTournament();

  const searchInputRef = useRef<HTMLInputElement>(null);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const toggleSearch = () => {
    setSearchActive((prev) => !prev);
    setSearchText('');

    if (!searchActive) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 0);
    }
  };

  const isRightSideOpen = selectedActivityLog;

  const { mutateAsync: exportLogs } = useExportActivityLogs({ token });

  const handleExport = async () => {
    try {
      await exportLogs(tournamentId);

      toast.success('Activity logs exported successfully.');
    } catch (error: any) {
      toast.error(error?.message);
    }
  };

  return (
    <div className="grid w-full grid-cols-12 gap-6">
      <div
        className={`${
          isRightSideOpen ? 'col-span-12 lg:col-span-7' : 'col-span-12'
        }`}
      >
        {/* User Table */}
        <div>
          <div className="items-center justify-between md:flex">
            <div className="mb-6 flex space-x-6 text-lg text-black">
              Activity Logs
            </div>
            <div className="mb-6 flex items-center space-x-4">
              {/* Search Bar */}
              <div className="flex items-center space-x-4">
                {searchActive && (
                  <input
                    ref={searchInputRef}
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
                      ? 'bg-maroon text-white'
                      : 'bg-transparent text-gray-500'
                  }`}
                >
                  {searchActive ? <X /> : <Search />}
                </button>
              </div>

              {/* export New Button */}
              <Button
                className="w-24 bg-[#CED4DA] text-[#495057] hover:bg-gray-100"
                onClick={handleExport}
              >
                Export
              </Button>
            </div>
          </div>
          <ActivityLogTable
            searchText={searchText}
            selectedActivityLog={selectedActivityLog}
            setSelectedActivityLog={setSelectedActivityLog}
          />
        </div>
      </div>
      {selectedActivityLog && (
        <div className="col-span-12 mb-8 mt-10 flex flex-col items-center justify-start lg:col-span-5 lg:mt-0">
          <div className="mb-8 flex w-full items-center justify-between">
            <h2 className="text-xl text-black">Activity Log Details</h2>
            <button
              className="focus:outline-none"
              onClick={() => setSelectedActivityLog(null)}
            >
              <X className="text-gray-600" />
            </button>
          </div>
          {/* Activity los details */}
          <ActivityLog logData={selectedActivityLog} />
        </div>
      )}
    </div>
  );
};

export default ActivityLogs;
