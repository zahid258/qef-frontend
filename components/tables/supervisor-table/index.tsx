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
import { PRINT_HEADERS, TABLE_HEADERS, TABLE_VIEW } from '@/constants/tabs';
import { BedgeStatus, status } from '@/constants/StaticText/supervisor';
import { useGetAllTournaments } from '@/react-query/hooks/tournament/useGetAllTournaments';
import { formatDate } from '@/utils/formateDate';
import minusCirlce from '@/public/minus-cirlce.svg';
import SupervisorUserTable from '../supervisor-user-table';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import { useSession } from 'next-auth/react';
import { CustomUser } from '@/auth.config';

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
  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const role = user?.role;
  const permissions = user?.permissions;
  const userId = user?.user_id;
  const [searchText] = useState('');
  const [selectedUser, setSelectedUser] = useState<IUser | null>(null);
  const [editingUser, setEditingUser] = useState<IUser | null>(null);
  const [newUserModalOpen, setNewUserModalOpen] = useState(false);

  const handleRowClick = (user: IUser) => {
    setSelectedUser(user);
  };

  const handleEditUser = (user: IUser) => {
    setEditingUser(user);
    setNewUserModalOpen(true);
  };

  const { data } = useGetAllTournaments(token, userId, role);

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

  const tournamentsToDisplay = filteredTournaments.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );
  const toggleDropdown = (id: number) => {
    setDropdownStates((prev) => {
      const newState = { ...prev };

      if (newState[id]) {
        newState[id] = false;
      } else {
        Object.keys(newState).forEach((key) => {
          newState[+key] = false;
        });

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
                  {activeTab === 'users' ? (
                    <></>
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
                {activeTab === 'users' ? (
                  <SupervisorUserTable
                    searchText={searchText}
                    onRowClick={handleRowClick}
                    onEditUser={handleEditUser}
                    selectedUser={selectedUser}
                    editingUser={editingUser}
                    newUserModalOpen={newUserModalOpen}
                  />
                ) : activeTab === 'print' ? (
                  activeUser?.map((users: any) => {
                    const selected = users?.id === multiplePrintBadgeModal?.id;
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
                ) : tournamentsToDisplay?.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-4 text-center text-black50">
                      No tournament Found.
                    </td>
                  </tr>
                ) : (
                  tournamentsToDisplay?.map((tournament) => {
                    const isSelected = selectedRow === tournament.tournament_id;

                    return (
                      <tr
                        onClick={() => {
                          setSelectedRow(tournament.tournament_id);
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
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupervisorTable;
