import {
  useQuery,
  UseQueryResult,
  keepPreviousData
} from '@tanstack/react-query';
import { getAllAdmins } from '@/react-query/api/admin/getAllAdmins';
import { IAdminUsersResponse } from '@/interface/admin/getAllAdmins';
import { Tournament } from '../../../constants/dashboard';

interface UseGetAllAdminsOptions {
  token: string;
  tournamentId?: number;
  page?: number;
  limit?: number;
  search?: string;
}

export const useGetAllAdmins = ({
  token,
  tournamentId,
  page = 1,
  limit = 10,
  search
}: UseGetAllAdminsOptions): UseQueryResult<IAdminUsersResponse, Error> => {
  return useQuery({
    queryKey: ['adminUsers', page, limit, search, tournamentId],
    queryFn: () => getAllAdmins(token, tournamentId, page, limit, search),
    enabled: !!token,
    placeholderData: keepPreviousData
  });
};
