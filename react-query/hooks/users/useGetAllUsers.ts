import {
  useQuery,
  UseQueryResult,
  keepPreviousData
} from '@tanstack/react-query';
import { getAllUsers } from '@/react-query/api/users/getAllUsers';
import { IUsersResponse } from '@/interface/users/getUsers';

interface UseGetAllUsersOptions {
  token: string;
  page?: number;
  limit?: number;
  search?: string;
  tournamentId?: string;
  roleCategoryId?: string;
  subRoleCategoryId?: string;
  printed?: boolean;
  status?: string;
  adminId?: string;
}

export const useGetAllUsers = ({
  token,
  page = 1,
  limit = 10,
  search,
  tournamentId,
  roleCategoryId,
  subRoleCategoryId,
  printed,
  status,
  adminId
}: UseGetAllUsersOptions): UseQueryResult<IUsersResponse, Error> => {
  return useQuery({
    queryKey: [
      'users',
      page,
      limit,
      search,
      roleCategoryId,
      subRoleCategoryId,
      printed,
      status,
      adminId
    ],
    queryFn: () =>
      getAllUsers(
        token,
        page,
        limit,
        search,
        String(tournamentId),
        String(roleCategoryId),
        String(subRoleCategoryId),
        printed,
        status,
        adminId
      ),
    enabled: !!token,
    staleTime: 0,
    gcTime: 0,
    placeholderData: keepPreviousData
  });
};
