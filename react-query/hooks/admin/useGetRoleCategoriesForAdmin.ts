import {
  getRoleCategoriesForAdmin,
  IRoleCategoriesResponse
} from '../../api/admin/getRoleCategoriesForAdmin';
import { useQuery, UseQueryResult } from '@tanstack/react-query';

interface UseGetRoleCategoriesOptions {
  adminId: number;
  tournamentId: number | undefined;
  token: string;
}

export const useGetRoleCategoriesForAdmin = ({
  adminId,
  tournamentId,
  token
}: UseGetRoleCategoriesOptions): UseQueryResult<
  IRoleCategoriesResponse,
  Error
> => {
  return useQuery({
    queryKey: ['roleCategories', adminId, tournamentId],
    queryFn: () => getRoleCategoriesForAdmin(adminId, tournamentId, token),
    enabled: !!token && !!adminId && !!tournamentId
  });
};
