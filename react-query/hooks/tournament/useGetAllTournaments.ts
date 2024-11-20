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
  userId: string | undefined,
  role: string | undefined,
  token: string
): UseQueryResult<ITournamentResponse, Error> => {
  return useQuery<ITournamentResponse, Error>({
    queryKey: ['tournaments'],
    queryFn: () => getAllTournaments(userId, role, token)
  });
};
