import {
  useQuery,
  UseQueryResult,
  keepPreviousData
} from '@tanstack/react-query';
import { getAllAdmins } from '@/react-query/api/admin/getAllAdmins';
import { IAdminUsersResponse } from '@/interface/admin/getAllAdmins';

interface UseGetAllAdminsOptions {
  token: string;
  page?: number;
  limit?: number;
  search?: string;
}

export const useGetAllAdmins = ({
  token,
  page = 1,
  limit = 10,
  search
}: UseGetAllAdminsOptions): UseQueryResult<IAdminUsersResponse, Error> => {
  return useQuery({
    queryKey: ['adminUsers', page, limit, search],
    queryFn: () => getAllAdmins(token, page, limit, search),
    enabled: !!token,
    placeholderData: keepPreviousData
  });
};
