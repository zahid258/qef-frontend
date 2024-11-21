import {
  useQuery,
  useQueryClient,
  UseQueryResult
} from '@tanstack/react-query';
import { getUserDetailsByTournamentId } from '@/react-query/api/accreditation-portal/getUserDetailsByTournamentId';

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
  tournament: Tournament;
  ok: boolean;
}

export const useGetUserDetailsByTournamentId = (
  token: any,
  userId: string | null,
  tournamentId: number | null,
  shouldFetch: boolean
): UseQueryResult<any, Error> => {
  return useQuery<any, Error>({
    queryKey: [`tournament-${userId}-${tournamentId}`],
    queryFn: () => getUserDetailsByTournamentId(token, userId, tournamentId),
    enabled: !!userId && !!tournamentId && shouldFetch,
    staleTime: 0,
    gcTime: 0
  });
};
