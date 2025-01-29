/* eslint-disable max-lines */
'use client';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger
} from '@radix-ui/react-dropdown-menu';
import { Search, X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';
import { CustomUser } from '@/auth.config';
import ActivityLogTable from '@/components/tables/activity-log-table';
import { Button } from '@/components/ui/button';
import { useTournament } from '@/context/TournamentContext';
import Filter from '@/public/filter.svg';
import { useGetUserRegistrationReport } from '@/react-query/hooks/reports/useUserRegistrationReport';
import { useGetRoleCategories } from '@/react-query/hooks/roleCategories/useAllRoleCategories';
import ActivityLog from './activity-log-details';

interface Filters {
  roleCategory: string;
  roleCategoryId?: string | number;
  subRoleCategory: string;
  subRoleCategoryId?: string | number;
  badgeStatus: string;
}

const ActivityLogs = () => {
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedActivityLog, setSelectedActivityLog] = useState<any>(null);
  const [shouldFetch, setShouldFetch] = useState<any>(false);

  const { tournamentId } = useTournament();

  const searchInputRef = useRef<HTMLInputElement>(null);

  const [filters, setFilters] = useState<Filters>({
    roleCategory: 'All',
    roleCategoryId: undefined,
    subRoleCategory: 'All',
    subRoleCategoryId: undefined,
    badgeStatus: 'All'
  });

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const role = user?.role;
  const adminId = role === 'Admin' ? user?.user_id : undefined;

  const toggleSearch = () => {
    setSearchActive((prev) => !prev);
    setSearchText('');

    if (!searchActive) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 0);
    }
  };

  const { data: roleCategories } = useGetRoleCategories({
    token,
    tournamentId: String(tournamentId),
    adminId
  });

  const handleApplyFilters = () => {
    setIsFilterOpen(false);
  };

  const handleResetFilters = () => {
    setFilters({
      roleCategory: 'All',
      subRoleCategory: 'All',
      badgeStatus: 'All'
    });
  };

  const normalizeWhitespace = (str: string) => str.trim().replace(/\s+/g, ' ');

  const handleRoleCategoryChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const selectedRoleCategory = e.target.value;

    const selectedCategoryData = roleCategories?.data.find(
      (category) =>
        normalizeWhitespace(category.eng_name) ===
        normalizeWhitespace(selectedRoleCategory)
    );

    setFilters((prevFilters) => ({
      ...prevFilters,
      roleCategory: selectedRoleCategory,
      roleCategoryId: selectedCategoryData?.role_category_id || undefined, // Set ID or undefined for "All"
      subRoleCategory: 'All', // Reset sub-role on role category change
      subRoleCategoryId: undefined // Reset sub-role ID
    }));

    // Update sub-role options
  };

  const {
    data: registrationData,
    isLoading: isLoadingRegistration,
    isSuccess: isRegistrationSuccess,
    error: registrationError
  } = useGetUserRegistrationReport({
    tournamentId,
    token: token || '',
    format: 'excel',
    shouldFetch: shouldFetch
  });
  useEffect(() => {
    if (
      shouldFetch &&
      registrationData &&
      !isLoadingRegistration &&
      isRegistrationSuccess &&
      !registrationError
    ) {
      if (registrationData?.body?.url) {
        window.open(registrationData?.body?.url, '_blank');
        setShouldFetch(false);
        // toast.success('Your report has been downloaded.');
      } else {
        setShouldFetch(false);
      }
    } else {
      setShouldFetch(false);
    }
  }, [
    registrationData,
    isLoadingRegistration,
    isRegistrationSuccess,
    registrationError
  ]);

  // const logData = {
  //   fullName: 'Hasheem Shera',
  //   role: 'Admin',
  //   activity: 'Bulk Printed User Badges',
  //   timestamp: '1/18/2025 23:12:17',
  //   oldAbbreviation: 'M',
  //   abbreviation: 'MPL',
  //   oldAccessZone: 'Media Lounge',
  //   accessZone: 'Media and Press Lounge',
  //   oldZoneColor: null,
  //   zoneColor: '#1E63DA',
  //   oldProtectedZone: true,
  //   protectedZone: '-',
  //   newAbbreviation: 'MPL',
  //   newAccessZone: 'Media and Press Lounge',
  //   newZoneColor: '#96C5B0',
  //   newProtectedZone: null,
  //   users: [
  //     { fullName: 'Neal McClure', registeredId: '069780658' },
  //     { fullName: 'Rogelio Muller', registeredId: '830080191' },
  //     { fullName: 'Christy Ankunding', registeredId: '114343541' },
  //     { fullName: 'Domingo Weimann', registeredId: '287008690' },
  //     { fullName: 'Casey Smitham', registeredId: '595400744' },
  //     { fullName: 'Nina Beier', registeredId: '274393557' },
  //     { fullName: 'Teri Pfeffer', registeredId: '919903014' },
  //     { fullName: 'Harvey Kertzmann', registeredId: '689382471' }
  //   ]
  // };

  const isRightSideOpen = selectedActivityLog;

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
              Activiy Logs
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

              {/* Filter Dropdown */}
              <DropdownMenu open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="flex items-center space-x-2 rounded-lg border-2 border-gray-800 px-4 py-2 text-gray-800"
                  >
                    <Image src={Filter} alt="Filter" />
                    <span>Filter</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  className="relative z-50 w-64 rounded-lg border border-gray-300 bg-white p-4 shadow-xl"
                  sideOffset={5}
                >
                  <div className="space-y-4">
                    {/* Role Category Filter */}
                    <div className="flex flex-col space-y-1">
                      <label className="text-sm font-medium  text-gray-700">
                        Role Category
                      </label>
                      <select
                        className="w-full rounded-md border border-gray-300 bg-white p-2 text-sm text-black"
                        value={filters.roleCategory}
                        onChange={handleRoleCategoryChange}
                      >
                        <option>All</option>
                        {roleCategories?.data.map((category) => (
                          <option key={category.role_category_id}>
                            {category.eng_name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Filter Actions */}
                    <div className="flex justify-between space-x-2 text-black">
                      <Button
                        variant="outline"
                        onClick={handleResetFilters}
                        className="w-full"
                      >
                        Reset
                      </Button>
                      <Button
                        onClick={handleApplyFilters}
                        className="w-full bg-maroon text-xs text-white"
                      >
                        Apply Filters
                      </Button>
                    </div>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
              {/* export New Button */}
              <Button
                className="w-24 bg-[#CED4DA] text-[#495057] hover:bg-gray-100"
                onClick={() => {
                  setShouldFetch(true);
                }}
              >
                Export
              </Button>
            </div>
          </div>
          <ActivityLogTable
            searchText={searchText}
            filters={filters}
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
