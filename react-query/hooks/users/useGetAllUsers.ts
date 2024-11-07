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
}

export const useGetAllUsers = ({
  token,
  page = 1,
  limit = 10,
  search
}: UseGetAllUsersOptions): UseQueryResult<IUsersResponse, Error> => {
  return useQuery({
    queryKey: ['users', page, limit, search],
    queryFn: () => getAllUsers(token, page, limit, search),
    enabled: !!token,
    placeholderData: keepPreviousData
  });
};
