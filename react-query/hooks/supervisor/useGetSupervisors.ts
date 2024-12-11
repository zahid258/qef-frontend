import { useQuery, UseQueryResult } from '@tanstack/react-query';
import {
  getSupervisors,
  ISupervisorResponse
} from '@/react-query/api/supervisor/getSupervisors';

interface UseGetSupervisorsOptions {
  token: string;
  tournamentId: string;
  page?: number;
  limit?: number;
  search?: string;
}

export const useGetSupervisors = ({
  token,
  tournamentId,
  page = 1,
  limit = 10,
  search = ''
}: UseGetSupervisorsOptions): UseQueryResult<ISupervisorResponse, Error> => {
  return useQuery({
    queryKey: ['supervisors', tournamentId, page, limit, search], 
    queryFn: () => getSupervisors(token, tournamentId, page, limit, search),
    enabled: !!token && !!tournamentId 
  });
};
