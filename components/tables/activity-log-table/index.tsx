/* eslint-disable max-lines */
'use client';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  HistoryIcon
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import React, { useEffect, useMemo, useState } from 'react';
import { CustomUser } from '@/auth.config';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Table, TableHeaders } from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { activities } from '@/constants/activity-logs';
import { useTournament } from '@/context/TournamentContext';
import Filter from '@/public/filter.svg';
import Filter_Red from '@/public/Filter_Red.svg';
import { useGetAllUsers } from '@/react-query/hooks/users/useGetAllUsers';

interface Filters {
  roleCategory: string;
  roleCategoryId?: string | number;
  subRoleCategory: string;
  subRoleCategoryId?: string | number;
  badgeStatus: string;
}

interface UserTableProps {
  searchText: string;
  selectedUser: any;
  filters: Filters;
  setSelectedUser: any;
  activeTabProp?: string;
  onTabChange?: (tab: string) => void;
}

const ActivityLogTable: React.FC<UserTableProps> = ({
  searchText,
  filters,
  setSelectedUser,
  activeTabProp,
  onTabChange,
  selectedUser
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [debouncedSearchText, setDebouncedSearchText] = useState(searchText);
  const [statusFilter, setStatusFilter] = useState('approved');
  const [activeTab, setActiveTab] = useState(activeTabProp || 'All Logs');
  const tabs = [
    'All Logs',
    'Created',
    'Edited',
    'Disabled',
    'Enabled',
    'Deleted',
    'Printed',
    'Imported',
    'Exported'
  ];
  const [filterRole, setFilterRole] = useState(filters.roleCategoryId);
  const [pageSize, setPageSize] = useState(50);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const { tournamentId } = useTournament();

  useEffect(() => {
    setFilterRole(filters.roleCategoryId);
  }, [filters]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [searchText]);

  useEffect(() => {
    if (activeTab === 'All Logs') {
      setCurrentPage(1);
      setStatusFilter('approved');
    } else if (activeTab === 'Created') {
      setCurrentPage(1);
      setStatusFilter('Disabled');
    } else if (activeTab === 'Edited') {
      setCurrentPage(1);
      setStatusFilter('pending');
    } else if (activeTab === 'Disabled') {
      setCurrentPage(1);
      setStatusFilter('rejected');
    } else if (activeTab === 'Enabled') {
      setCurrentPage(1);
      setStatusFilter('');
    } else if (activeTab === 'Deleted') {
      setCurrentPage(1);
      setStatusFilter('rejected');
    } else if (activeTab === 'Printed') {
      setCurrentPage(1);
      setStatusFilter('');
    } else if (activeTab === 'Imported') {
      setCurrentPage(1);
      setStatusFilter('');
    } else if (activeTab === 'Exported') {
      setCurrentPage(1);
      setStatusFilter('');
    }
    onTabChange?.(activeTab);
  }, [activeTab, onTabChange]);

  // Fetch users using the custom hook
  const { data } = useGetAllUsers(
    user?.role == 'Admin'
      ? {
          token,
          page: currentPage,
          limit: pageSize,
          search: debouncedSearchText,
          tournamentId: tournamentId,
          roleCategoryId: String(filterRole),
          status: statusFilter || undefined,
          adminId: user?.user_id
        }
      : {
          token,
          page: currentPage,
          limit: pageSize,
          search: debouncedSearchText,
          tournamentId: tournamentId,
          roleCategoryId: String(filterRole),
          status: statusFilter || undefined
        }
  );
  const userActivitiesLogs = useMemo(
    () => [
      {
        id: 1,
        fullName: 'Oleg Gorokhov',
        role: 'Super Admin',
        activity: 'Enabled Access Zone',
        status: 'Enabled',
        timestamp: '2025-01-23 09:15:00',
        abbreviation: 'SEC',
        accessZone: 'Security Room',
        zoneColor: '#1E63DA',
        ProtectedZone: true
      },
      {
        id: 2,
        fullName: 'Oleg Gorokhov',
        role: 'Admin',
        activity: 'Edited Access Zone',
        status: 'Edited',
        timestamp: '2025-01-23 08:42:00',
        ProtectedZone: true,
        protectedZone: '-',
        newAbbreviation: 'MPL',
        newAccessZone: 'Media and Press Lounge',
        newZoneColor: '#96C5B0',
        newProtectedZone: null,
        oldZoneColor: null,
        zoneColor: '#1E63DA',
        oldProtectedZone: true
      },
      {
        id: 3,
        fullName: 'Oleg Gorokhov',
        role: 'User',
        activity: 'Deleted User Account',
        status: 'Deleted',
        timestamp: '2025-01-22 16:10:00',
        oldZoneColor: null,
        zoneColor: '#1E63DA',
        oldProtectedZone: true,
        protectedZone: '-',
        newAbbreviation: 'MPL',
        newAccessZone: 'Media and Press Lounge',
        newZoneColor: '#96C5B0',
        newProtectedZone: null
      },
      {
        id: 4,
        fullName: 'Oleg Gorokhov',
        role: 'Admin',
        activity: 'Created Badge Configuration',
        status: 'Created',
        timestamp: '2025-01-22 14:30:00',
        oldZoneColor: null,
        zoneColor: '#1E63DA',
        oldProtectedZone: true,
        protectedZone: '-',
        newAbbreviation: 'MPL',
        newAccessZone: 'Media and Press Lounge',
        newZoneColor: '#96C5B0',
        newProtectedZone: null
      },
      {
        id: 5,
        fullName: 'Hassan Ameer',
        role: 'Supervisor',
        activity: 'Disabled Sub-Role Category',
        status: 'Disabled',
        timestamp: '2025-01-21 11:45:00',
        abbreviation: 'SEC',
        accessZone: 'Security Room',
        zoneColor: '#1E63DA',
        ProtectedZone: false
      },
      {
        id: 6,
        fullName: 'Oleg Gorokhov',
        role: 'Super Admin',
        activity: 'Enabled Admin Account',
        status: 'Enabled',
        timestamp: '2025-01-21 10:05:00',
        abbreviation: 'SEC',
        accessZone: 'Security Room',
        zoneColor: '#1E63DA',
        ProtectedZone: true
      },
      {
        id: 7,
        fullName: 'Hassan Ameer',
        role: 'Admin',
        activity: 'Imported Users',
        status: 'Imported',
        timestamp: '2025-01-20 13:20:00',
        users: [
          { fullName: 'Neal McClure', registeredId: '069780658' },
          { fullName: 'Rogelio Muller', registeredId: '830080191' },
          { fullName: 'Christy Ankunding', registeredId: '114343541' },
          { fullName: 'Domingo Weimann', registeredId: '287008690' },
          { fullName: 'Casey Smitham', registeredId: '595400744' },
          { fullName: 'Nina Beier', registeredId: '274393557' },
          { fullName: 'Teri Pfeffer', registeredId: '919903014' },
          { fullName: 'Harvey Kertzmann', registeredId: '689382471' }
        ]
      },
      {
        id: 8,
        fullName: 'Hassan Ameer',
        role: 'User',
        activity: 'Printed User Badge',
        status: 'Printed',
        timestamp: '2025-01-19 15:50:00',
        users: [
          { fullName: 'Neal McClure', registeredId: '069780658' },
          { fullName: 'Rogelio Muller', registeredId: '830080191' },
          { fullName: 'Christy Ankunding', registeredId: '114343541' },
          { fullName: 'Domingo Weimann', registeredId: '287008690' },
          { fullName: 'Casey Smitham', registeredId: '595400744' },
          { fullName: 'Nina Beier', registeredId: '274393557' },
          { fullName: 'Teri Pfeffer', registeredId: '919903014' },
          { fullName: 'Harvey Kertzmann', registeredId: '689382471' }
        ]
      }
    ],
    []
  );
  // Handle pagination
  const totalUser = userActivitiesLogs.length || 0;
  const totalPages = data?.totalPages || 1;

  const [sortConfig, setSortConfig] = useState<{
    key: string | null;
    direction: 'asc' | 'desc' | null;
  }>({
    key: null,
    direction: null
  });

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' | null = 'asc';

    if (sortConfig.key === key) {
      if (sortConfig.direction === 'asc') direction = 'desc';
      else if (sortConfig.direction === 'desc') direction = null;
    }

    setSortConfig({ key: direction === null ? null : key, direction });
  };

  const filteredData = useMemo(() => {
    if (activeTab === 'All Logs') return userActivitiesLogs;

    return userActivitiesLogs.filter((log) => log.activity.includes(activeTab));
  }, [activeTab, userActivitiesLogs]);

  const sortedData = useMemo(() => {
    if (!sortConfig.key || !sortConfig.direction) return filteredData; // Default, no sorting

    return [...filteredData].sort((a, b) => {
      const aValue = a[sortConfig.key as keyof typeof a] as string;
      const bValue = b[sortConfig.key as keyof typeof b] as string;

      return sortConfig.direction === 'asc'
        ? aValue?.localeCompare(bValue)
        : bValue?.localeCompare(aValue);
    });
  }, [filteredData, sortConfig]);

  const paginatedData = sortedData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  return (
    <div className="min-h-[92vh] rounded-xl bg-charcoal p-5">
      {/* Pagination row */}
      <div className="mb-4 flex items-center justify-between">
        {/* Left side of pagination */}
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

          {/* Example pagination with ellipses */}
          {[...Array(totalPages)].map((_, index) => {
            const pageNumber = index + 1;

            if (
              pageNumber === 1 ||
              pageNumber === totalPages ||
              (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
            ) {
              return (
                <button
                  key={pageNumber}
                  onClick={() => setCurrentPage(pageNumber)}
                  className={`rounded-full px-4 py-2 ${
                    currentPage === pageNumber
                      ? 'bg-pink-100 text-gray-800'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {pageNumber}
                </button>
              );
            } else if (
              (pageNumber === currentPage - 2 && pageNumber > 2) ||
              (pageNumber === currentPage + 2 && pageNumber < totalPages - 1)
            ) {
              return (
                <span key={pageNumber} className="px-2 text-gray-600">
                  ...
                </span>
              );
            }
            return null;
          })}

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

        {/* Right side of pagination */}
        <div className="flex gap-4">
          <div className="flex h-8 items-center gap-2">
            <HistoryIcon size={20} className="text-[#881439]" />
            <span className="text-black">
              {paginatedData.length} out of {totalUser}
            </span>
          </div>
          <p className="flex h-8 items-center text-black">
            Page {currentPage} of {totalPages}
          </p>

          {/* Page-size Selector */}
          <div className="flex h-8 items-center gap-2">
            <span className="text-gray-600">Show</span>
            <Select
              value={String(pageSize)}
              onValueChange={(value) => {
                setPageSize(Number(value));
                setCurrentPage(1);
              }}
            >
              <SelectTrigger className="h-8 w-[70px] border-gray-200 bg-white text-black">
                <SelectValue placeholder="50" />
              </SelectTrigger>
              <SelectContent className="bg-white text-gray-900">
                <SelectItem value="10" className="hover:bg-gray-100">
                  10
                </SelectItem>
                <SelectItem value="20" className="hover:bg-gray-100">
                  20
                </SelectItem>
                <SelectItem value="50" className="hover:bg-gray-100">
                  50
                </SelectItem>
                <SelectItem value="100" className="hover:bg-gray-100">
                  100
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="mb-4 ">
        <Tabs defaultValue={activeTab}>
          <TabsList className="flex !h-auto w-full flex-row items-center justify-start !bg-transparent">
            <div className="selectscroll flex flex-nowrap items-center justify-start space-x-2 overflow-x-auto">
              {tabs.map((tab, index) => (
                <TabsTrigger
                  key={index}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-xl !bg-transparent px-4 py-2 !text-black shadow-xl transition-all ${
                    activeTab === tab ? '!bg-maroon !text-white' : ''
                  }`}
                  value={tab}
                >
                  {tab}
                </TabsTrigger>
              ))}
            </div>
          </TabsList>
        </Tabs>
      </div>

      <div className="relative h-[calc(92vh-120px)] overflow-x-auto">
        <Table showMinHeight minWidth="70rem">
          <TableHeaders
            headers={[
              {
                title: (
                  <div
                    onClick={() => handleSort('fullName')}
                    className={`flex cursor-pointer items-center justify-between gap-2 ${
                      sortConfig.key === 'name'
                        ? 'text-maroon'
                        : 'text-gray-600'
                    }`}
                  >
                    Full Name
                    <Image
                      src={
                        sortConfig.key === 'fullName'
                          ? sortConfig.direction === 'asc'
                            ? Filter_Red
                            : sortConfig.direction === 'desc'
                            ? Filter
                            : Filter
                          : Filter
                      }
                      alt="Filter"
                      width={20}
                      height={20}
                      className={
                        sortConfig.key === 'fullName' && !sortConfig.direction
                          ? 'opacity-50'
                          : 'opacity-100'
                      }
                    />
                  </div>
                ),
                className: 'text-left'
              },

              // Role Column
              {
                title: (
                  <div
                    onClick={() => handleSort('role')}
                    className={`flex cursor-pointer items-center justify-between gap-2 ${
                      sortConfig.key === 'roleCategory'
                        ? 'text-maroon'
                        : 'text-gray-600'
                    }`}
                  >
                    Role
                    <Image
                      src={
                        sortConfig.key === 'roleCategory'
                          ? sortConfig.direction === 'asc'
                            ? Filter_Red
                            : sortConfig.direction === 'desc'
                            ? Filter
                            : Filter
                          : Filter
                      }
                      alt="Filter"
                      width={20}
                      height={20}
                      className={
                        sortConfig.key === 'roleCategory' &&
                        !sortConfig.direction
                          ? 'opacity-50'
                          : 'opacity-100'
                      }
                    />
                  </div>
                ),
                className: 'text-left'
              },

              // Logged Activity Column
              {
                title: (
                  <div
                    className={`flex cursor-pointer items-center justify-between gap-2 ${
                      sortConfig.key === 'activity'
                        ? 'text-maroon'
                        : 'text-gray-600'
                    }`}
                  >
                    Logged Activity
                  </div>
                ),
                className: 'text-left'
              },

              // Timestamp Column
              {
                title: (
                  <div
                    onClick={() => handleSort('timestamp')}
                    className={`flex cursor-pointer items-center justify-between gap-2 ${
                      sortConfig.key === 'date'
                        ? 'text-maroon'
                        : 'text-gray-600'
                    }`}
                  >
                    Timestamp
                    <Image
                      src={
                        sortConfig.key === 'date'
                          ? sortConfig.direction === 'asc'
                            ? Filter_Red
                            : sortConfig.direction === 'desc'
                            ? Filter
                            : Filter
                          : Filter
                      }
                      alt="Filter"
                      width={20}
                      height={20}
                      className={
                        sortConfig.key === 'date' && !sortConfig.direction
                          ? 'opacity-50'
                          : 'opacity-100'
                      }
                    />
                  </div>
                ),
                className: 'text-left'
              },

              // Empty/Extra Column (if needed)
              {
                title: <div className="text-gray-600" />,
                className: 'text-left'
              }
            ]}
          />

          <tbody className="overflow-hidden">
            {sortedData.length === 0 ? (
              <tr className="border-t">
                <td colSpan={5} className="p-3 text-center text-gray-400">
                  No available activity logs.
                </td>
              </tr>
            ) : (
              sortedData.map((user, index) => (
                <tr
                  key={user.id} // Ensure `key` is unique and placed on the `<tr>`
                  className={`border-t border-gray-300  ${
                    selectedUser && user.id === selectedUser?.id
                      ? 'bg-gray-200'
                      : 'bg-none hover:bg-gray-100'
                  }  ${index > 8 ? '' : 'border-b'}`}
                >
                  {/* Name */}
                  <td className="p-3 text-gray-800">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span>{user.fullName}</span>
                      </div>
                    </div>
                  </td>

                  {/* Role */}
                  <td className="p-3 text-gray-800">{user.role || 'N/A'}</td>

                  {/* Activity */}
                  <td className="p-3 text-gray-800">
                    <div className="flex items-center space-x-2">
                      {/* Find the activity from the activities array */}
                      {activities
                        .filter((activity) => activity.label === user.activity)
                        .map((filteredActivity) => (
                          <span
                            key={filteredActivity.label}
                            className={`flex items-center justify-center gap-x-2  text-sm font-medium `}
                          >
                            <div
                              className={`size-4 rounded-full ${filteredActivity.background}`}
                            />
                            <div
                              className={`${filteredActivity.color} capitalize`}
                            >
                              {filteredActivity.type}
                            </div>
                            <div>{filteredActivity.label}</div>
                          </span>
                        ))}
                    </div>
                  </td>
                  {/* <td className="p-3 text-gray-800">
                    {user.activity || 'N/A'}
                  </td> */}

                  {/* Date */}
                  <td className="p-3  text-gray-800">{user.timestamp}</td>

                  {/* Action */}
                  <td className="p-3  text-center text-black">
                    <span
                      className="cursor-pointer rounded-xl border px-3 py-2 "
                      onClick={() => setSelectedUser(user)}
                    >
                      View Details
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </div>
      <div className="mt-4">
        <div className="mb-4 flex items-center justify-between">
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
            {[...Array(totalPages)].map((_, index) => {
              const pageNumber = index + 1;

              if (
                pageNumber === 1 ||
                pageNumber === totalPages ||
                (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
              ) {
                return (
                  <button
                    key={pageNumber}
                    onClick={() => setCurrentPage(pageNumber)}
                    className={`rounded-full px-4 py-2 ${
                      currentPage === pageNumber
                        ? 'bg-pink-100 text-gray-800'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {pageNumber}
                  </button>
                );
              } else if (
                (pageNumber === currentPage - 2 && pageNumber > 2) ||
                (pageNumber === currentPage + 2 && pageNumber < totalPages - 1)
              ) {
                return (
                  <span key={pageNumber} className="px-2 text-gray-600">
                    ...
                  </span>
                );
              }
              return null;
            })}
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
          {/* Page Info */}
          <div className="flex gap-4">
            <div className="flex h-8 items-center gap-2">
              <HistoryIcon size={20} className="text-[#881439]" />

              <span className="text-black">{paginatedData.length}</span>
            </div>
            <p className="flex h-8 items-center text-black">
              page {currentPage} of {totalPages}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityLogTable;
