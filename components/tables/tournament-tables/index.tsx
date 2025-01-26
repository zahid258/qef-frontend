/* eslint-disable max-lines */
'use client';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import VerifyIdentityModal from '@/components/modal/verify-identity-modal';
import Spinner from '@/components/spinner';
import { Badge } from '@/components/ui/badge';
import { Table, TableHeaders } from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { useTournament } from '@/context/TournamentContext';
import { useDeleteTournament } from '@/react-query/hooks/tournament/useDeleteTournament';
import { useGetAllTournaments } from '@/react-query/hooks/tournament/useGetAllTournaments';
import { formatDate } from '@/utils/formateDate';
import { hasPermission } from '@/utils/hasPermission';
import { useUpdateTournament } from '@/react-query/hooks/tournament/useUpdateTournament';
import { IUpdateTournamentRequest } from '@/interface/createTournament';
import TournamentTableDropdown from './TournamentTableDropdown';

const TournamentTable = ({
  activeTab,
  searchText
}: {
  activeTab: string;
  searchText: string;
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [selectedTournamentId, setSelectedTournamentId] = useState<
    string | null
  >(null);
  const [debouncedSearchText, setDebouncedSearchText] = useState(searchText);

  const { setTournamentDetails } = useTournament();
  const router = useRouter();

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const role = user?.role;
  const permissions = user?.permissions;
  const userId = user?.user_id;

  const {
    data: tournaments,
    isLoading,
    isError
  } = useGetAllTournaments({
    token,
    userId,
    role,
    status: undefined,
    page: currentPage,
    limit: pageSize,
    searchText: debouncedSearchText,
    activeTab
  });

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [searchText]);

  const totalPages = tournaments?.totalPages || 1;
  const totalTournaments = tournaments?.totalItems || 0;

  const { mutateAsync: updateTournament } = useUpdateTournament();
  const { mutateAsync: deleteTournament } = useDeleteTournament();

  const handleDeleteTournament = async () => {
    try {
      await deleteTournament({
        token,
        tournamentId: selectedTournamentId || ''
      });
      toast.success('Tournament deleted successfully.');
    } catch (error: any) {
      toast.error(error?.message);
    }
  };

  const openVerifyIdentityModal = (tournamentId: number) => {
    setSelectedTournamentId(String(tournamentId));
    setIsVerifyModalOpen(true);
  };

  const handleDuplicateTournament = (selectedTournament: any) => {
    const query = encodeURIComponent(JSON.stringify(selectedTournament));
    router.push(`/duplicate?selectedTournament=${query}`);
  };

  const handleTournamentStatusUpdate = async (
    selectedTournament: IUpdateTournamentRequest,
    status: string
  ) => {
    if (selectedTournament?.tournament_id && status) {
      selectedTournament.status = status;

      try {
        await updateTournament({ ...selectedTournament, token });
        toast.success('Tournament status updated successfully');
      } catch (error: any) {
        toast.error(error.message);
      }
    }
  };

  const handleTournamentClick = (
    tournament_id: number,
    official_full_name: string
  ) => {
    setTournamentDetails(tournament_id, official_full_name);
    const path =
      role === 'Super Admin' || role === 'Admin' ? '/dashboard' : '/';
    router.push(path);
  };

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
    <div className="min-w-screen rounded-xl bg-white p-5">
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
              Tournaments {tournaments?.tournaments.length} out of{' '}
              {totalTournaments}
            </span>
          </div>
          <p className="flex h-8 items-center text-black">
            page {currentPage} of {totalPages}
          </p>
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

      <Table minWidth="60rem">
        <TableHeaders
          headers={
            activeTab === 'current'
              ? [
                  { title: '#', className: 'text-left w-[5%]' },
                  {
                    title: 'Name of Tournament',
                    className: 'text-left w-[30%]'
                  },
                  { title: 'Start Date', className: 'text-left w-[20%]' },
                  { title: 'End Date', className: 'text-left w-[20%]' },
                  { title: 'Location', className: 'text-left w-[20%]' },
                  { title: 'Status', className: 'text-center w-[10%]' },
                  { title: '', className: 'text-right w-[5%]' }
                ]
              : [
                  { title: '#', className: 'text-left w-[5%]' },
                  {
                    title: 'Name of Tournament',
                    className: 'text-left w-[30%]'
                  },
                  { title: 'Start Date', className: 'text-left w-[20%]' },
                  { title: 'End Date', className: 'text-left w-[20%]' },
                  { title: 'Location', className: 'text-left w-[20%]' },
                  { title: '', className: 'text-right w-[5%]' }
                ]
          }
        />
        <tbody>
          {isLoading ? (
            <tr>
              <td
                colSpan={activeTab === 'current' ? 7 : 6}
                className="p-4 text-center"
              >
                <Spinner />
              </td>
            </tr>
          ) : isError || !tournaments ? (
            <tr>
              <td
                colSpan={activeTab === 'current' ? 7 : 6}
                className="p-4 text-center text-gray-400"
              >
                No available tournaments.
              </td>
            </tr>
          ) : (
            tournaments?.tournaments?.map((tournament, index) => (
              <tr
                key={tournament.tournament_id}
                className="border-t border-gray-300"
              >
                <td
                  className="cursor-pointer p-3 text-gray-400"
                  onClick={() =>
                    handleTournamentClick(
                      tournament.tournament_id,
                      tournament.official_full_name
                    )
                  }
                >
                  {index + 1 + (currentPage - 1) * pageSize}
                </td>
                <td
                  className="cursor-pointer p-3 text-gray-800 hover:text-blue-500"
                  onClick={() =>
                    handleTournamentClick(
                      tournament.tournament_id,
                      tournament.official_full_name
                    )
                  }
                >
                  {tournament.official_full_name}
                </td>
                <td
                  className="cursor-pointer p-3 text-left text-gray-800"
                  onClick={() =>
                    handleTournamentClick(
                      tournament.tournament_id,
                      tournament.official_full_name
                    )
                  }
                >
                  {formatDate(tournament.start_date)}
                </td>
                <td
                  className="cursor-pointer p-3 text-left text-gray-800"
                  onClick={() =>
                    handleTournamentClick(
                      tournament.tournament_id,
                      tournament.official_full_name
                    )
                  }
                >
                  {formatDate(tournament.end_date)}
                </td>
                <td
                  className="cursor-pointer p-3 text-left text-gray-800"
                  onClick={() =>
                    handleTournamentClick(
                      tournament.tournament_id,
                      tournament.official_full_name
                    )
                  }
                >
                  {tournament.location}
                </td>
                {activeTab === 'current' && (
                  <td className="p-3 text-center">
                    {tournament.status === 'active' ? (
                      <Badge variant="active">Active</Badge>
                    ) : (
                      <Badge className="bg-yellow-100 px-5 py-2 text-base font-normal text-yellow-700">
                        Disabled
                      </Badge>
                    )}
                  </td>
                )}
                {hasPermission(permissions, [
                  'Delete Tournaments',
                  'Duplicate Tournaments'
                ]) && (
                  <td className="relative p-4 text-right">
                    <TournamentTableDropdown
                      tournament={tournament}
                      handleDuplicateTournament={handleDuplicateTournament}
                      openVerifyIdentityModal={openVerifyIdentityModal}
                      handleTournamentStatusUpdate={
                        handleTournamentStatusUpdate
                      }
                    />
                  </td>
                )}
              </tr>
            ))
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
                Tournaments {tournaments?.tournaments.length} out of{' '}
                {totalTournaments}
              </span>
            </div>
            <p className="flex h-8 items-center text-black">
              page {currentPage} of {totalPages}
            </p>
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
      </div>

      <VerifyIdentityModal
        isModalOpen={isVerifyModalOpen}
        closeModal={() => setIsVerifyModalOpen(false)}
        entityName="Tournament"
        onDelete={handleDeleteTournament}
      />
    </div>
  );
};

export default TournamentTable;
