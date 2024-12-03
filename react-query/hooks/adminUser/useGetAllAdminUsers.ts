import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getAdminUsers } from '@/react-query/api/adminUser/getAllAdminsUsers';
import { IAdminUserResponse } from '@/interface/super-admin/getAllAdminUser';

interface UseGetAdminUsersOptions {
  token: string;
  tournamentId: string; 
}

export const useGetAdminUsers = ({
  token,
  tournamentId
}: UseGetAdminUsersOptions): UseQueryResult<IAdminUserResponse, Error> => {
  return useQuery({
    queryKey: ['adminUsers', tournamentId], 
    queryFn: () => getAdminUsers(token, tournamentId),
    enabled: !!token && !!tournamentId, 
  });
};
