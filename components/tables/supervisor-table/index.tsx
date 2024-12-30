/* eslint-disable max-lines */
'use client';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';
import { useSession } from 'next-auth/react';
import { useGetAllTournaments } from '@/react-query/hooks/tournament/useGetAllTournaments';
import { formatDate } from '@/utils/formateDate';
import minusCirlce from '@/public/minus-cirlce.svg';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import { CustomUser } from '@/auth.config';
import { useTournament } from '@/context/TournamentContext';
import { Table, TableHeaders } from '@/components/ui/table';
import SupervisorUserTable from '../supervisor-user-table';

type SupervisorTableProps = {
  onStatusClick: (status: any) => void;
  activeTab: string;
  activeUser?: any;
  setRegistrationStatus?: any;
  printBadgeModal?: any;
  multiplePrintBadgeModal?: any;
  setMultiplePrintBadgeModal?: any;
  categoryDetails: any;
  tournamentId: any;
  previewUser?: any;
  setInviteUser?: any;
};

const SupervisorTable = ({
  onStatusClick,
  activeUser,
  activeTab,
  setRegistrationStatus,
  setMultiplePrintBadgeModal,
  multiplePrintBadgeModal,
  categoryDetails,
  tournamentId,
  previewUser,
  setInviteUser
}: SupervisorTableProps) => {
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const role = user?.role;
  const userId = user?.user_id;
  const [searchText] = useState('');
  const [selectedUser, setSelectedUser] = useState<IUser | null>(null);
  const [editingUser, setEditingUser] = useState<IUser | null>(null);
  const [newUserModalOpen, setNewUserModalOpen] = useState(false);

  const { setTournamentDetails } = useTournament();

  const handleRowClick = (user: IUser) => {
    setSelectedUser(user);
  };

  const handleEditUser = (user: IUser) => {
    setEditingUser(user);
    setNewUserModalOpen(true);
  };

  const { data } = useGetAllTournaments({
    token,
    userId,
    role
  });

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

  return (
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
          of {totalPages || 0}
        </p>
      </div>

      {/* Table */}
      <Table>
        <TableHeaders
          headers={
            activeTab === 'users'
              ? []
              : activeTab === 'print'
              ? [
                  { title: 'Full Name', className: 'text-left' },
                  { title: 'Print Count', className: 'text-center w-[220px]' },
                  { title: '', className: 'text-center w-[50px]' }
                ]
              : [
                  {
                    title: 'Name of Tournament',
                    className: 'text-left w-[30%]'
                  },
                  { title: 'Start Date', className: 'text-left w-[20%]' },
                  { title: 'End Date', className: 'text-left w-[20%]' },
                  { title: 'Location', className: 'text-left w-[20%]' },
                  { title: 'Status', className: 'text-center w-[5%]' }
                ]
          }
        />

        <tbody>
          {activeTab === 'users' ? (
            <SupervisorUserTable
              setInviteUser={setInviteUser}
              searchText={searchText}
              onRowClick={handleRowClick}
              onEditUser={handleEditUser}
              selectedUser={selectedUser}
              editingUser={editingUser}
              newUserModalOpen={newUserModalOpen}
              categoryDetails={categoryDetails}
              tournamentId={tournamentId}
              previewUser={previewUser}
            />
          ) : activeTab === 'print' ? (
            activeUser?.map((users: any) => {
              const selected = users?.id === multiplePrintBadgeModal?.id;
              return (
                <tr
                  onClick={() => {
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
                  key={tournament.tournament_id}
                  className={`border-b border-gray-300  hover:bg-gray-100 ${
                    isSelected ? 'bg-gray-100' : ''
                  }`}
                >
                  <td
                    className="cursor-pointer p-4 text-gray-800"
                    onClick={() => {
                      setSelectedRow(tournament.tournament_id);
                      onStatusClick(tournament);
                      setTournamentDetails(
                        +tournament.tournament_id,
                        tournament.official_full_name
                      );
                    }}
                  >
                    {tournament.official_full_name}
                  </td>
                  <td
                    className="cursor-pointer p-4 text-left text-gray-800"
                    onClick={() => {
                      setSelectedRow(tournament.tournament_id);
                      onStatusClick(tournament);
                      setTournamentDetails(
                        +tournament.tournament_id,
                        tournament.official_full_name
                      );
                    }}
                  >
                    {formatDate(tournament.start_date)}
                  </td>
                  <td
                    className="cursor-pointer p-4 text-left text-gray-800"
                    onClick={() => {
                      setSelectedRow(tournament.tournament_id);
                      onStatusClick(tournament);
                      setTournamentDetails(
                        +tournament.tournament_id,
                        tournament.official_full_name
                      );
                    }}
                  >
                    {formatDate(tournament.end_date)}
                  </td>
                  <td
                    className="cursor-pointer p-4 text-left text-gray-800"
                    onClick={() => {
                      setSelectedRow(tournament.tournament_id);
                      onStatusClick(tournament);
                      setTournamentDetails(
                        +tournament.tournament_id,
                        tournament.official_full_name
                      );
                    }}
                  >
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
      </Table>
    </div>
  );
};

export default SupervisorTable;
