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
  // const [pageSize, setPageSize] = useState(10);
  const [pageSize] = useState(10);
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

  // const totalTournamnets = tournaments?.totalItems || 0;
  const totalPages = tournaments?.totalPages || 1;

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

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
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

  return (
    <div className="min-w-screen rounded-xl bg-white p-5">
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

        <div className="flex gap-4">
          <p className="text-black">
            page {currentPage} of {totalPages}
          </p>
          {/* <p className="text-black">
            Tournaments {tournaments?.tournaments.length} out of{' '}
            {totalTournamnets}
          </p>

          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            className="ml-4 rounded border p-2"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select> */}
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
