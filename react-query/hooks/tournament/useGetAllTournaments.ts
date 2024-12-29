import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getAllTournaments } from '@/react-query/api/tournament/getAllTournaments';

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

export const useGetAllTournaments = (
  token: string,
  userId: string | undefined,
  role: string | undefined,
  status?: string,
  page: number = 1,
  limit: number = 10,
  searchText?: string,
  activeTab?: string,
  shouldFetch: boolean = true
): UseQueryResult<ITournamentResponse, Error> => {
  return useQuery<ITournamentResponse, Error>({
    queryKey: ['tournaments', status, page, limit, searchText, activeTab],
    queryFn: () =>
      getAllTournaments(
        token,
        userId,
        role,
        status,
        page,
        limit,
        searchText,
        activeTab
      ),
    enabled: !!token && shouldFetch,
    staleTime: 0,
    gcTime: 0
  });
};
