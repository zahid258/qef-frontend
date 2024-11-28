import {
  useQuery,
  UseQueryResult,
  keepPreviousData
} from '@tanstack/react-query';
import { getRoleCategoriesByTournament } from '@/react-query/api/roleCategories/getAllRoleCategoriesForTournament';
import { IRoleCategoriesResponse } from '@/interface/role-categories/getRoleCategories';

interface UseGetRoleCategoriesByTournamentOptions {
  token: string;
  tournamentId: string;
  page?: number;
  limit?: number;
  search?: string;
  adminId?: string;
}

export const useGetRoleCategoriesByTournament = ({
  token,
  tournamentId,
  page = 1,
  limit = 10,
  search,
  adminId
}: UseGetRoleCategoriesByTournamentOptions): UseQueryResult<
  IRoleCategoriesResponse,
  Error
> => {
  return useQuery({
    queryKey: ['roleCategories', tournamentId, page, limit, search],
    queryFn: () =>
      getRoleCategoriesByTournament(token, tournamentId, page, limit, search, adminId),
    enabled: !!token && !!tournamentId,
    placeholderData: keepPreviousData
  });
};
