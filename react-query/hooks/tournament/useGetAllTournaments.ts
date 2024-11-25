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
  ok: boolean;
}

export const useGetAllTournaments = (
  token: string,
  userId: string | undefined,
  role: string | undefined,
  status?: string,
  shouldFetch?: boolean
): UseQueryResult<ITournamentResponse, Error> => {
  return useQuery<ITournamentResponse, Error>({
    queryKey: ['tournaments', `tournaments-${status}`],
    queryFn: () => getAllTournaments(token, userId, role, status),
    enabled: !!token && shouldFetch,
    staleTime: 0,
    gcTime: 0
  });
};
