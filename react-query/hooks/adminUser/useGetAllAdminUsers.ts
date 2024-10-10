import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getAdminUsers } from '@/react-query/api/adminUser/getAllAdminsUsers';
import { IAdminUserResponse } from '@/interface/super-admin/getAllAdminUser';

interface UseGetAdminUsersOptions {
  token: string;
}

export const useGetAdminUsers = ({
  token
}: UseGetAdminUsersOptions): UseQueryResult<IAdminUserResponse, Error> => {
  return useQuery({
    queryKey: ['adminUsers'],
    queryFn: () => getAdminUsers(token),
    enabled: !!token
  });
};
