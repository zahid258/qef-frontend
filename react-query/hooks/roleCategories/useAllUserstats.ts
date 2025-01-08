import { useQuery, UseQueryResult } from '@tanstack/react-query';
import {
  getAllUserStats,
  IAllUserResponse
} from '@/react-query/api/roleCategories/getAllUserStats';

interface UseGetRoleCategoriesForTournamentOptions {
  token: string;
  tournamentId: string;
}

export const useGetAllUsersStats = ({
  token,
  tournamentId
}: UseGetRoleCategoriesForTournamentOptions): UseQueryResult<
  IAllUserResponse,
  Error
> => {
  return useQuery({
    queryKey: ['AllUserRole', tournamentId],
    queryFn: () => getAllUserStats(token, tournamentId),
    enabled: !!token && !!tournamentId
  });
};
