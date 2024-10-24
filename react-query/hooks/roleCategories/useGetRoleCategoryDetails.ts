import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getRoleCategoryDetailsById } from '@/react-query/api/roleCategories/getRoleCategoryDetails';
import { IRoleCategoryDetailsResponse } from '@/interface/role-categories/roleCategoryDetails';

interface UseGetRoleCategoryDetailsOptions {
  token: string;
  roleCategoryId: string;
}

export const useGetRoleCategoryDetails = ({
  token,
  roleCategoryId
}: UseGetRoleCategoryDetailsOptions): UseQueryResult<
  IRoleCategoryDetailsResponse,
  Error
> => {
  return useQuery({
    queryKey: ['roleCategoryDetails', roleCategoryId],
    queryFn: () => getRoleCategoryDetailsById(token, roleCategoryId),
    enabled: !!token && !!roleCategoryId
  });
};
