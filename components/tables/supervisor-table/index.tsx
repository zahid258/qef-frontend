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
import { TABLE_HEADERS, TABLE_VIEW } from '@/constants/tabs';
import { BedgeStatus, status } from '@/constants/StaticText/supervisor';

type SupervisorTableProps = {
  onStatusClick: (status: any) => void;
  activeTab: string;
  activeUser?: any;
  setRegistrationStatus?: any;
};

const SupervisorTable = ({
  onStatusClick,
  activeUser,
  activeTab,
  setRegistrationStatus
}: SupervisorTableProps) => {
  const dropdownRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const [dropdownStates, setDropdownStates] = useState<{
    [key: number]: boolean;
  }>({});
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const totalPages = Math.ceil(staticTournaments.length / pageSize);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  // Filter tournaments to display based on pagination and activeTab condition
  const tournamentsToDisplay = staticTournaments
    .filter((tournament) => {
      if (activeTab === 'All Tournaments') {
        return true;
      } else if (activeTab === 'Active') {
        return tournament.status.toLowerCase() === 'active';
      } else if (activeTab === 'Inactive') {
        return tournament.status.toLowerCase() === 'inactive';
      }
      return false;
    })
    .slice((currentPage - 1) * pageSize, currentPage * pageSize);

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
            {currentPage} - {tournamentsToDisplay.length / totalPages} of{' '}
            {totalPages}
          </p>
        </div>

        {/* Table */}
        <div className="mt-6 min-h-screen rounded-xl border border-gray-300">
          <div className="h-full rounded-xl bg-charcoal p-0">
            <table className="h-full w-full bg-charcoal">
              <thead>
                <tr className="uppercase text-gray-400">
                  {activeTab === 'view' ? (
                    <>
                      <th className="w-fit border-b p-3 font-normal">
                        <Checkbox
                          checked={false}
                          className="flex h-[18px] w-[18px] justify-start border border-black bg-transparent "
                          aria-label="Select All Users"
                        />
                      </th>
                      {TABLE_VIEW.map((header, index) => (
                        <th
                          key={index}
                          className={`border-b p-3 font-normal ${header.align} `}
                        >
                          {header.key}
                        </th>
                      ))}
                      <th className="border-b p-3"></th>
                    </>
                  ) : (
                    TABLE_HEADERS.map((header, index) => (
                      <th
                        key={index}
                        className={`border-b p-3 font-normal ${header.align} ${
                          header.width || ''
                        }`}
                      >
                        {header.key}
                      </th>
                    ))
                  )}
                </tr>
              </thead>
              <tbody>
                {activeTab === 'view'
                  ? activeUser?.users?.map((users: any) => (
                      <tr
                        onClick={() => {
                          setRegistrationStatus(users);
                        }}
                        key={users.id}
                        className="border-b border-gray-300 hover:bg-gray-100"
                      >
                        <td className="cursor-pointer p-3 text-gray-800">
                          <Checkbox
                            checked={false}
                            className="flex h-[18px] w-[18px] justify-start border border-black bg-transparent "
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
                            <span className="gold-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal ">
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
                          {users.bedgeStatus === 1 ? (
                            <span className="tealGreen-style inline-block min-w-[120px]  rounded-xl px-3 py-1 text-[14px] font-normal ">
                              {BedgeStatus.Printed}
                            </span>
                          ) : users.bedgeStatus === 0 ? (
                            <span className="gray-style inline-block min-w-[120px]   rounded-xl px-3 py-1 text-[14px] font-normal ">
                              {BedgeStatus.NotPrinted}
                            </span>
                          ) : users.bedgeStatus === 2 ? (
                            <span className="red-style inline-block min-w-[120px]  rounded-xl px-3 py-1 text-[14px] font-normal ">
                              {BedgeStatus.NotAvailable}
                            </span>
                          ) : users.bedgeStatus === 3 ? (
                            <span className="teadGreen-style inline-block min-w-[120px]  rounded-xl px-3 py-1 text-[14px] font-normal ">
                              {BedgeStatus.Collected}
                            </span>
                          ) : null}
                        </td>
                        <td className="relative  text-right">
                          <div
                            ref={(ref) =>
                              (dropdownRefs.current[users.id] = ref)
                            }
                          >
                            <ThreeDotsButton
                              onClick={() => toggleDropdown(users.id)}
                            />
                            {dropdownStates[users.id] && (
                              <div className="absolute right-4 z-10 mt-2 w-[227px] rounded-lg bg-charcoal   py-3 shadow-md">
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
                                      <span>Privew Badge</span>
                                    </button>
                                  </li>
                                </ul>
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  : tournamentsToDisplay.map((tournament) => (
                      <tr
                        onClick={() => onStatusClick(tournament)}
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
                    ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupervisorTable;
