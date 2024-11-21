'use client';
import { Checkbox } from '@/components/ui/checkbox';
import ThreeDotsButton from '@/components/ui/three-dots-button';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useRef, useState } from 'react';
import personalCard from '@/public/personalcardIcon.svg';
import profileCard from '@/public/profileIcon.svg';
import Image from 'next/image';
import { staticTournaments } from '@/constants/demo';
import { PRINT_HEADERS, TABLE_HEADERS, TABLE_VIEW } from '@/constants/tabs';
import { BedgeStatus, status } from '@/constants/StaticText/supervisor';
import { useGetAllTournaments } from '@/react-query/hooks/tournament/useGetAllTournaments';
import { formatDate } from '@/utils/formateDate';
import minusCirlce from '@/public/minus-cirlce.svg';

type SupervisorTableProps = {
  onStatusClick: (status: any) => void;
  activeTab: string;
  activeUser?: any;
  setRegistrationStatus?: any;
  setPrintBadgeModal?: any;
  printBadgeModal?: any;
  registrationStatus?: any;
  setInviteUser?: any;
  selctedAllPrintBadge?: any;
  setSelctedAllPrintBadge?: any;
  multiplePrintBadgeModal?: any;
  setMultiplePrintBadgeModal?: any;
};

const SupervisorTable = ({
  onStatusClick,
  activeUser,
  activeTab,
  setRegistrationStatus,
  setPrintBadgeModal,
  registrationStatus,
  printBadgeModal,
  setInviteUser,
  setSelctedAllPrintBadge,
  selctedAllPrintBadge,
  setMultiplePrintBadgeModal,
  multiplePrintBadgeModal
}: SupervisorTableProps) => {
  const dropdownRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [dropdownStates, setDropdownStates] = useState<{
    [key: number]: boolean;
  }>({});
  const { data, isLoading, isError, isSuccess } = useGetAllTournaments();

  const pageSize = 10;

  const filteredTournaments =
    data?.tournaments.filter((tournament) => {
      if (activeTab === 'All Tournaments') {
        return true;
      } else if (activeTab.toLowerCase() === 'active') {
        return tournament.status.toLowerCase() === 'active';
      } else if (activeTab.toLowerCase() === 'inactive') {
        return tournament.status.toLowerCase() === 'disabled';
      }
      return false;
    }) || [];

  const totalPages = activeUser
    ? Math.ceil(activeUser.length / pageSize)
    : Math.ceil(filteredTournaments.length / pageSize);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  // Get the tournaments to display based on pagination
  const tournamentsToDisplay = filteredTournaments.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );
  const toggleDropdown = (id: number) => {
    setDropdownStates((prev) => {
      // Create a new state object
      const newState = { ...prev };

      // If the dropdown is already open, close it
      if (newState[id]) {
        newState[id] = false;
      } else {
        // Close all dropdowns first
        Object.keys(newState).forEach((key) => {
          newState[+key] = false;
        });

        // Toggle the clicked dropdown
        newState[id] = true;
      }

      return newState;
    });
  };

  return (
    <div>
      <div className="min-h-screen rounded-xl border bg-charcoal p-5">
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
            {currentPage} -{' '}
            {totalPages && tournamentsToDisplay?.length > 0
              ? tournamentsToDisplay?.length
              : activeUser?.length}{' '}
            {/* {activeUser && }{' '} */}
            of {totalPages || 0}
          </p>
        </div>

        {/* Table */}
        <div className="mt-6 min-h-screen rounded-xl border border-gray-300">
          <div className="h-full rounded-xl bg-charcoal p-0">
            <table className="h-full w-full bg-charcoal">
              <thead>
                <tr className="text-sm uppercase text-gray-400 ">
                  {activeTab === 'view' ? (
                    <>
                      <th className="w-fit border-b p-3 font-normal">
                        <Checkbox
                          checked={selctedAllPrintBadge !== undefined}
                          onClick={() => {
                            if (selctedAllPrintBadge) {
                              setSelctedAllPrintBadge(undefined);
                            } else {
                              setSelctedAllPrintBadge(activeUser);
                            }
                          }}
                          className={`flex h-[18px] w-[18px] justify-start border border-black bg-transparent ${
                            selctedAllPrintBadge ? '!bg-gold' : ''
                          }`}
                          aria-label="Select All Users"
                        />
                      </th>
                      {TABLE_VIEW.map((header, index) => (
                        <th
                          key={index}
                          className={`border-b p-3 text-sm  font-normal ${header.align} `}
                        >
                          {header.key}
                        </th>
                      ))}
                      <th className="border-b p-3"></th>
                    </>
                  ) : activeTab === 'print' ? (
                    PRINT_HEADERS.map((header, index) => (
                      <th
                        key={index}
                        className={`border-b p-3 text-sm font-normal   ${header.align} `}
                      >
                        {header.key}
                      </th>
                    ))
                  ) : (
                    TABLE_HEADERS.map((header, index) => (
                      <th
                        key={index}
                        className={`border-b p-3 text-sm font-normal  ${
                          header.align
                        } ${header.width || ''}`}
                      >
                        {header.key}
                      </th>
                    ))
                  )}
                </tr>
              </thead>
              <tbody>
                {activeTab === 'view'
                  ? activeUser?.map((users: any) => {
                      const selected =
                        registrationStatus?.id === users.id ||
                        selctedAllPrintBadge !== undefined;
                      const selectedUser =
                        printBadgeModal?.id === users.id ||
                        selctedAllPrintBadge !== undefined;

                      return (
                        <tr
                          onClick={(e: any) => {
                            e.stopPropagation();
                            setInviteUser(false); // Prevent click propagation
                            if (!selected) {
                              setRegistrationStatus(users); // Set registrationStatus to selected user
                              setPrintBadgeModal(undefined); // Clear printBadgeModal when registrationStatus is selected
                            }
                          }}
                          key={users.id}
                          className={`border-b border-gray-300 hover:bg-gray-100 ${
                            selectedUser || selected ? 'bg-gray-100' : ''
                          }`}
                        >
                          <td className="cursor-pointer p-3 text-gray-800">
                            <Checkbox
                              checked={selectedUser}
                              onClick={(e: any) => {
                                e.stopPropagation(); // Prevent parent row click
                                if (!selectedUser) {
                                  setPrintBadgeModal(users); // Set printBadgeModal to selected user
                                  setRegistrationStatus(undefined); // Clear registrationStatus when printBadgeModal is selected
                                }
                              }}
                              className={`flex h-[18px] w-[18px] justify-start border border-black bg-transparent ${
                                selectedUser ? '!bg-gold' : ''
                              }`}
                              aria-label="Select All Users"
                            />
                          </td>
                          <td className="cursor-pointer p-4 text-gray-800">
                            {users.name}
                          </td>
                          <td className="p-4 text-start text-gray-800">
                            {users.email}
                          </td>
                          <td className="p-3 text-center">
                            {users.status === 1 ? (
                              <span className="tealGreen-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal text-[#3EAA9C]">
                                {status.Accepted}
                              </span>
                            ) : users.status === 0 ? (
                              <span className="gray-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal ">
                                {status.Invited}
                              </span>
                            ) : users.status === 2 ? (
                              <span className="golden-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal ">
                                {status.Pending}
                              </span>
                            ) : users.status === 3 ? (
                              <span className="red-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal ">
                                {status.Rejected}
                              </span>
                            ) : users.status === 4 ? (
                              <span className="gray-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal ">
                                {status.Inactive}
                              </span>
                            ) : null}
                          </td>
                          <td className="p-3 text-center">
                            {users.badgeStatus === 1 ? (
                              <span className="tealGreen-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal ">
                                {BedgeStatus.Printed}
                              </span>
                            ) : users.badgeStatus === 0 ? (
                              <span className="gray-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal ">
                                {BedgeStatus.NotPrinted}
                              </span>
                            ) : users.badgeStatus === 2 ? (
                              <span className="red-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal ">
                                {BedgeStatus.NotAvailable}
                              </span>
                            ) : users.badgeStatus === 3 ? (
                              <span className="tealGreen-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal ">
                                {BedgeStatus.Collected}
                              </span>
                            ) : null}
                          </td>
                          <td className="relative text-right">
                            <div
                              ref={(ref) =>
                                (dropdownRefs.current[users.id] = ref)
                              }
                            >
                              <ThreeDotsButton
                                onClick={(e: any) => {
                                  e.stopPropagation();
                                  toggleDropdown(users.id);
                                }}
                              />
                              {dropdownStates[users.id] && (
                                <div className="absolute right-4 z-10 mt-2 w-[227px] rounded-lg bg-charcoal py-3 shadow-md">
                                  <ul className="flex flex-col">
                                    <li className="hover:bg-gray-100">
                                      <button className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600">
                                        <Image
                                          src={profileCard}
                                          alt="profile Card"
                                        />
                                        <span>Preview User Details</span>
                                      </button>
                                    </li>
                                    <li className="hover:bg-gray-100">
                                      <button className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600">
                                        <Image
                                          src={personalCard}
                                          alt="personal Card"
                                        />
                                        <span>Preview Badge</span>
                                      </button>
                                    </li>
                                  </ul>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  : activeTab === 'print'
                  ? activeUser?.map((users: any) => {
                      const selected =
                        users?.id === multiplePrintBadgeModal?.id;
                      return (
                        <tr
                          onClick={() => {
                            console.log('calling');
                            setRegistrationStatus(undefined);
                            setMultiplePrintBadgeModal(users);
                          }}
                          key={users.id}
                          className={`border-b border-gray-300  hover:bg-gray-100 ${
                            selected && 'bg-gray-100'
                          } `}
                        >
                          <td className="cursor-pointer p-4 text-gray-800">
                            {users.name}
                          </td>
                          <td className="cursor-pointer p-4 text-center text-gray-800">
                            {users.printCount}
                          </td>
                          <td className="p-4 text-start text-gray-800">
                            <Image
                              src={minusCirlce}
                              alt="minus-cirlce"
                              width={30}
                              height={30}
                            />
                          </td>
                        </tr>
                      );
                    })
                  : tournamentsToDisplay?.map((tournament) => {
                      const isSelected =
                        selectedRow === tournament.tournament_id;

                      return (
                        <tr
                          onClick={() => {
                            setSelectedRow(tournament.tournament_id); // Set the selected row
                            onStatusClick({
                              tournamentId: tournament.tournament_id,
                              officialFullName: tournament.official_full_name
                            });
                          }}
                          key={tournament.tournament_id}
                          className={`border-b border-gray-300 hover:cursor-pointer hover:bg-gray-100 ${
                            isSelected ? 'bg-gray-100' : ''
                          }`}
                        >
                          <td className="cursor-pointer p-4 text-gray-800">
                            {tournament.official_full_name}
                          </td>
                          <td className="p-4 text-center text-gray-800">
                            {formatDate(tournament.start_date)}
                          </td>
                          <td className="p-4 text-center text-gray-800">
                            {formatDate(tournament.end_date)}
                          </td>
                          <td className="p-4 text-center text-gray-800">
                            {tournament.location}
                          </td>
                          <td className="p-3 text-center">
                            {tournament.status.toLowerCase() === 'active' ? (
                              <span className="inline-block min-w-[100px] rounded-xl border border-[#3EAA9C] bg-[#4DD4C340] px-3 py-1 text-[14px] font-normal text-[#3EAA9C]">
                                Active
                              </span>
                            ) : (
                              <span className="inline-block min-w-[100px] rounded-xl border border-black bg-gray-100 px-3 py-1 text-[14px] font-normal text-black">
                                Inactive
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupervisorTable;
