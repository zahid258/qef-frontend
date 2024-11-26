import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { IAdminUserResponse } from '@/interface/super-admin/getAllAdminUser';
import { getSuperAdminUsers } from '@/react-query/api/superAdminUser/getAllSuperAdminsUsers';

interface UseGetAdminUsersOptions {
  token: string;
}

export const useGetSuperAdminUsers = ({
  token
}: UseGetAdminUsersOptions): UseQueryResult<IAdminUserResponse, Error> => {
  return useQuery({
    queryKey: ['superAdminUsers'],
    queryFn: () => getSuperAdminUsers(token),
    enabled: !!token
  });
};
