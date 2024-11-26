import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getAllRejectionReasons } from '@/react-query/api/rejection-reasons/getAllRejectionReasons';
import { RejectionReasonsResponse } from '@/react-query/api/rejection-reasons/getAllRejectionReasons'; 

export const useGetAllRejectionReasons = (token: string): UseQueryResult<RejectionReasonsResponse, Error> => {
  return useQuery({
    queryKey: ['rejectionReasons'],
    queryFn: () => getAllRejectionReasons(token),
    enabled: !!token
  });
};
