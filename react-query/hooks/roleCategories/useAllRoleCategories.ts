import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { IRoleCategoriesResponse } from '@/react-query/api/roleCategories/allRoleCategories';
import { getRoleCategories } from '@/react-query/api/roleCategories/allRoleCategories';

interface UseGetRoleCategoriesForTournamentOptions {
  token: string;
  tournamentId: string;
  status?: boolean;
  adminId?: string;
}

export const useGetRoleCategories = ({
  token,
  tournamentId,
  status, 
  adminId
}: UseGetRoleCategoriesForTournamentOptions): UseQueryResult<
  IRoleCategoriesResponse,
  Error
> => {
  return useQuery({
    queryKey: ['roleCategories', tournamentId, status, adminId],
    queryFn: () => getRoleCategories(token, tournamentId, status, adminId),
    enabled: !!token && !!tournamentId
  });
};
