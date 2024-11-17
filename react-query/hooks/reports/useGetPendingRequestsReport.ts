import { getPendingRequestsReport } from '@/react-query/api/reports/getPendingRequestsReport';
import { useQuery, UseQueryResult } from '@tanstack/react-query';

interface UseGetPendingRequestsReportOptions {
  token: string;
  format: 'pdf' | 'csv' | 'excel';
  shouldFetch: boolean;
}

export const useGetPendingRequestsReport = ({
  token,
  format,
  shouldFetch
}: UseGetPendingRequestsReportOptions): UseQueryResult<any, Error> => {
  const queryResult = useQuery({
    queryKey: ['pendingRequestsReport', format],
    queryFn: () => getPendingRequestsReport({ format }, token),
    enabled: !!token && shouldFetch,
    staleTime: 5 * 60 * 1000
  });

  return queryResult;
};
