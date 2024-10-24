'use client';
import VerifyIdentityModal from '@/components/modal/verify-identity-modal';
import Spinner from '@/components/spinner';
import { Badge } from '@/components/ui/badge';
import { useTournament } from '@/context/TournamentContext';
import { useGetAllTournaments } from '@/react-query/hooks/tournament/useGetAllTournaments';
import { formatDate } from '@/utils/formateDate';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { useDeleteTournament } from '@/react-query/hooks/tournament/useDeleteTournament';
import { useSession } from 'next-auth/react';
import { CustomUser } from '@/auth.config';

const TournamentTable = ({
  activeTab,
  searchText
}: {
  activeTab: string;
  searchText: string;
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [dropdownStates, setDropdownStates] = useState<{
    [key: number]: boolean;
  }>({});
  const dropdownRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [selectedTournamentId, setSelectedTournamentId] = useState<
    number | null
  >(null);
  const { data, isLoading, isError, isSuccess } = useGetAllTournaments();
  const { setTournamentDetails } = useTournament();
  const router = useRouter();

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const {
    mutate: deleteTournament,
    isPending,
    isError: deleteError,
    isSuccess: deleteSuccess
  } = useDeleteTournament();

  const handleDeleteTournament = (tournamentId: number) => {
    deleteTournament({ token, tournamentId: tournamentId.toString() });
  };

  useEffect(() => {
    if (deleteError) {
      toast.error('Failed to delete tournament.');
    }

    if (deleteSuccess) {
      toast.success('Tournament deleted successfully.');
    }
  }, [deleteError, deleteSuccess]);

  const totalPages = Math.ceil((data?.tournaments.length || 0) / 10);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const toggleDropdown = (id: number) => {
    console.log('Dropdown toggled for index:', id);
    setDropdownStates((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const closeAllDropdowns = () => {
    setDropdownStates({});
  };

  const openVerifyIdentityModal = (tournamentId: number) => {
    setSelectedTournamentId(tournamentId);
    setIsVerifyModalOpen(true);
  };

  const handleDuplicateTournament = (tournamentId: number) => {
    toast.success('Tournament duplicated successfully.');
  };

  useEffect(() => {
    if (isError) {
      toast.error('Failed to get Tournaments.');
    }

    if (isSuccess) {
      toast.success('Tournaments fetched successfully.');
    }
  }, [isError, isSuccess]);

  const sortedTournaments =
    data?.tournaments.sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    ) || [];

  const currentTournaments =
    sortedTournaments.filter(
      (t) =>
        t.status === 'active' &&
        t.official_full_name.toLowerCase().includes(searchText.toLowerCase())
    ) || [];

  const pastTournaments =
    sortedTournaments.filter(
      (t) =>
        t.status === 'disabled' &&
        t.official_full_name.toLowerCase().includes(searchText.toLowerCase())
    ) || [];

  const tournamentsToDisplay =
    activeTab === 'current' ? currentTournaments : pastTournaments;

  const handleTournamentClick = (
    tournament_id: number,
    official_full_name: string
  ) => {
    setTournamentDetails(tournament_id, official_full_name);
    router.push('/dashboard');
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      Object.keys(dropdownRefs.current).forEach((key) => {
        const ref = dropdownRefs.current[parseInt(key)];
        if (ref && !ref.contains(event.target as Node)) {
          setDropdownStates((prev) => ({ ...prev, [parseInt(key)]: false }));
        }
      });
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="rounded-xl bg-white p-5">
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
          {currentPage}-{totalPages} of {totalPages}
        </p>
      </div>

      <div className="mt-6 overflow-x-auto rounded-xl border border-gray-300 bg-white">
        <table className="min-w-full bg-white">
          <thead>
            <tr className="font-medium uppercase text-gray-400">
              {activeTab === 'current' ? (
                <>
                  <th className="p-4 text-left">#</th>
                  <th className="p-4 text-left">Name of Tournament</th>
                  <th className="p-4 text-left">Start Date</th>
                  <th className="p-4 text-left">End Date</th>
                  <th className="p-4 text-left">Location</th>
                  <th className="w-5 p-4 text-center">Status</th>
                  <th className="p-4 text-left"></th>
                </>
              ) : (
                <>
                  <th className="p-4 text-left">#</th>
                  <th className="p-4 text-left">Name of Tournament</th>
                  <th className="p-4 text-left">Start Date</th>
                  <th className="p-4 text-left">End Date</th>
                  <th className="p-4 text-left">Location</th>
                  <th className="p-4 text-left"></th>
                </>
              )}
            </tr>
          </thead>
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
            ) : tournamentsToDisplay.length === 0 ? (
              <tr>
                <td
                  colSpan={activeTab === 'current' ? 7 : 6}
                  className="p-4 text-center text-gray-400"
                >
                  No available tournaments.
                </td>
              </tr>
            ) : (
              tournamentsToDisplay
                .slice((currentPage - 1) * 10, currentPage * 10)
                .map((tournament, index) => (
                  <tr
                    key={tournament.tournament_id}
                    className="border-t border-gray-300"
                  >
                    <td className="p-4 text-gray-400">
                      {index + 1 + (currentPage - 1) * 10}
                    </td>
                    <td
                      className="cursor-pointer p-4 text-gray-800 hover:text-blue-500"
                      onClick={() =>
                        handleTournamentClick(
                          tournament.tournament_id,
                          tournament.official_full_name
                        )
                      }
                    >
                      {tournament.official_full_name}
                    </td>
                    <td className="p-4 text-gray-800">
                      {formatDate(tournament.start_date)}
                    </td>
                    <td className="p-4 text-gray-800">
                      {formatDate(tournament.end_date)}
                    </td>
                    <td className="p-4 text-gray-800">{tournament.location}</td>
                    {activeTab === 'current' && (
                      <td className="p-3">
                        {tournament.status === 'active' ? (
                          <Badge variant="active">Active</Badge>
                        ) : (
                          <Badge className="bg-yellow-100 px-5 py-2 text-base font-normal text-yellow-700">
                            Scheduled
                          </Badge>
                        )}
                      </td>
                    )}
                    <td className="p-4 text-right">
                      <div ref={(ref) => (dropdownRefs.current[index] = ref)}>
                        <button
                          className="flex h-10 w-10 items-start justify-center rounded-lg border-2 border-gray-700 text-xl font-bold text-gray-700 focus:outline-none"
                          onClick={() => toggleDropdown(index)}
                        >
                          <span className="text-xl font-bold">...</span>
                        </button>
                        {dropdownStates[index] && (
                          <div className="absolute right-0 z-10 mt-2 w-48 rounded-2xl border border-gray-300 bg-white shadow-md">
                            <ul className="flex flex-col">
                              <li className="hover:bg-gray-100">
                                <button
                                  onClick={() => {
                                    handleDuplicateTournament(
                                      tournament.tournament_id
                                    );
                                    closeAllDropdowns();
                                  }}
                                  className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                                >
                                  <span>Duplicate</span>
                                </button>
                              </li>
                              <li className="hover:bg-gray-100">
                                <button
                                  onClick={() => {
                                    handleDeleteTournament(
                                      tournament.tournament_id
                                    );
                                    // openVerifyIdentityModal(
                                    //   tournament.tournament_id
                                    // );
                                    closeAllDropdowns();
                                  }}
                                  className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                                >
                                  <span>Delete</span>
                                </button>
                              </li>
                            </ul>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
            )}
          </tbody>
        </table>
      </div>
      <VerifyIdentityModal
        isModalOpen={isVerifyModalOpen}
        closeModal={() => setIsVerifyModalOpen(false)}
        entityName="Tournament"
        zoneId={selectedTournamentId}
        token={''}
      />
    </div>
  );
};

export default TournamentTable;
