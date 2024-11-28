import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { IRoleCategoriesResponse } from '@/react-query/api/roleCategories/allRoleCategories';
import { getRoleCategories } from '@/react-query/api/roleCategories/allRoleCategories';

interface UseGetRoleCategoriesForTournamentOptions {
  token: string;
  tournamentId: string;
  status?: boolean;
}

export const useGetRoleCategories = ({
  token,
  tournamentId,
  status
}: UseGetRoleCategoriesForTournamentOptions): UseQueryResult<
  IRoleCategoriesResponse,
  Error
> => {
  return useQuery({
    queryKey: ['roleCategories', tournamentId],
    queryFn: () => getRoleCategories(token, tournamentId, status),
    enabled: !!token && !!tournamentId
  });
};
