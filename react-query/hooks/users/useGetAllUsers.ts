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
}

export const useGetAllUsers = ({
  token,
  page = 1,
  limit = 10,
  search,
  tournamentId = ''
}: UseGetAllUsersOptions): UseQueryResult<IUsersResponse, Error> => {
  return useQuery({
    queryKey: ['users', page, limit, search],
    queryFn: () => getAllUsers(token, page, limit, search, tournamentId),
    enabled: !!token,
    placeholderData: keepPreviousData
  });
};
