import { getPendingRequestsReport } from '@/react-query/api/reports/getPendingRequestsReport';
import { useQuery, UseQueryResult } from '@tanstack/react-query';

interface UseGetPendingRequestsReportOptions {
  token: string;
  tournamentId: any;
  format: 'pdf' | 'csv' | 'excel';
  shouldFetch: boolean;
}

export const useGetPendingRequestsReport = ({
  token,
  tournamentId,
  format,
  shouldFetch
}: UseGetPendingRequestsReportOptions): UseQueryResult<any, Error> => {
  const queryResult = useQuery({
    queryKey: ['pendingRequestsReport', format],
    queryFn: () => getPendingRequestsReport({ tournamentId, format }, token),
    enabled: !!token && shouldFetch,
    staleTime: 0
  });

  return queryResult;
};
