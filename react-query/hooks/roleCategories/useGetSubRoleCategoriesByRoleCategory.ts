import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { ISubrolesResponse } from '@/interface/subrole-category/getSubRoleCategories';
import { getSubrolesByRole } from '@/react-query/api/roleCategories/getSubRoleCategoriesByRoleCategory';

interface UseGetSubrolesByRoleOptions {
  token: string;
  roleId: string;
}

export const useGetSubrolesByRole = ({
  token,
  roleId
}: UseGetSubrolesByRoleOptions): UseQueryResult<ISubrolesResponse, Error> => {
  return useQuery({
    queryKey: ['subroleCategories', roleId],
    queryFn: () => getSubrolesByRole(token, roleId),
    enabled: !!token && !!roleId
  });
};
