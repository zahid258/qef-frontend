import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getTournamentById } from '@/react-query/api/tournament/getTournamentById';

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

export const useGetTournamentById = (
  id: number,
  token: string
): UseQueryResult<ITournamentResponse, Error> => {
  return useQuery<ITournamentResponse, Error>({
    queryKey: ['tournament', id],
    queryFn: () => getTournamentById(id, token),
    enabled: !!id
  });
};
