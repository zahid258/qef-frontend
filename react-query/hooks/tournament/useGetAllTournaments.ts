import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getAllTournaments } from '@/react-query/api/tournament/getAllTournaments';
import { Tournament } from '../../../constants/dashboard';

interface Tournament {
  tournament_id: number;
  official_full_name: string;
  short_name: string;
  start_date: string;
  end_date: string;
  location: string;
  status: 'active' | 'disabled';
  created_at: string;
  updated_at: string;
}

interface ITournamentResponse {
  tournaments: Tournament[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  ok: boolean;
}

export const useGetAllTournaments = ({
  token,
  userId,
  role,
  status,
  page = 1,
  limit = 10,
  searchText,
  activeTab,
  shouldFetch = true,
  tournamentStatus
}: {
  token: string;
  userId?: string;
  role?: string;
  status?: string;
  page?: number;
  limit?: number;
  searchText?: string;
  activeTab?: string;
  shouldFetch?: boolean;
  tournamentStatus?: string;
}): UseQueryResult<ITournamentResponse, Error> => {
  return useQuery<ITournamentResponse, Error>({
    queryKey: [
      'tournaments',
      status,
      page,
      limit,
      searchText,
      activeTab,
      tournamentStatus
    ],
    queryFn: () =>
      getAllTournaments({
        token,
        userId,
        role,
        status,
        page,
        limit,
        searchText,
        activeTab,
        tournamentStatus
      }),
    enabled: !!token && shouldFetch,
    staleTime: 0,
    gcTime: 0
  });
};
