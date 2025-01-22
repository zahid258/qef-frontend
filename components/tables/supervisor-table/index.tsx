/* eslint-disable max-lines */
'use client';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { useState } from 'react';
import { CustomUser } from '@/auth.config';
import { Table, TableHeaders } from '@/components/ui/table';
import { useTournament } from '@/context/TournamentContext';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import minusCirlce from '@/public/minus-cirlce.svg';
import { useGetAllTournaments } from '@/react-query/hooks/tournament/useGetAllTournaments';
import { formatDate } from '@/utils/formateDate';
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
  const [pageSize, setPageSize] = useState(10);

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
    role,
    page: currentPage,
    limit: pageSize,
    searchText: '',
    tournamentStatus: activeTab
  });

  const totalPages = data?.totalPages || 0;

  const tournaments = data?.tournaments || [];

  const goToPreviousPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const goToLastPage = () => {
    setCurrentPage(totalPages);
  };

  return (
    <div className="min-h-screen rounded-xl border bg-charcoal p-5">
      {/* Pagination Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="rounded-full text-gray-600"
            >
              <ChevronFirst />
            </button>
            <button
              onClick={goToPreviousPage}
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
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className="rounded-full text-gray-600"
            >
              <ChevronRight />
            </button>
            <button
              onClick={goToLastPage}
              disabled={currentPage === totalPages}
              className="rounded-full text-gray-600"
            >
              <ChevronLast />
            </button>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex h-8 items-center">
            <span className="text-black">
              Supervisors {tournaments?.length} out of {totalPages * pageSize}
            </span>
          </div>
          <p className="flex h-8 items-center text-black">
            page {currentPage} of {totalPages}
          </p>
          <div className="flex h-8 items-center gap-2">
            <span className="text-gray-600">Show</span>
            <select
              value={String(pageSize)}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="h-8 w-[70px] border-gray-200 bg-white text-black"
            >
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>
          </div>
        </div>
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
          ) : tournaments?.length === 0 ? (
            <tr>
              <td colSpan={6} className="p-4 text-center text-black50">
                No tournament Found.
              </td>
            </tr>
          ) : (
            tournaments?.map((tournament) => {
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
      <div className="mt-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1">
              <button
                onClick={() => setCurrentPage(1)}
                disabled={currentPage === 1}
                className="rounded-full text-gray-600"
              >
                <ChevronFirst />
              </button>
              <button
                onClick={goToPreviousPage}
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
                  (pageNumber >= currentPage - 1 &&
                    pageNumber <= currentPage + 1)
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
                  (pageNumber === currentPage + 2 &&
                    pageNumber < totalPages - 1)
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
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className="rounded-full text-gray-600"
              >
                <ChevronRight />
              </button>
              <button
                onClick={goToLastPage}
                disabled={currentPage === totalPages}
                className="rounded-full text-gray-600"
              >
                <ChevronLast />
              </button>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-8 items-center">
              <span className="text-black">
                Supervisors {tournaments?.length} out of {totalPages * pageSize}
              </span>
            </div>
            <p className="flex h-8 items-center text-black">
              page {currentPage} of {totalPages}
            </p>
            <div className="flex h-8 items-center gap-2">
              <span className="text-gray-600">Show</span>
              <select
                value={String(pageSize)}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="h-8 w-[70px] border-gray-200 bg-white text-black"
              >
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupervisorTable;
