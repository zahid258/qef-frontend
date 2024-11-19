import { getRejectedUsersReport } from '@/react-query/api/reports/getRejectedUsersReport';
import { useQuery, UseQueryResult } from '@tanstack/react-query';

interface UseGetRejectedUsersReportOptions {
  token: string;
  tournamentId: any;
  format: 'pdf' | 'csv' | 'excel';
  shouldFetch: boolean;
}

export const useGetRejectedUsersReport = ({
  token,
  tournamentId,
  format,
  shouldFetch
}: UseGetRejectedUsersReportOptions): UseQueryResult<any, Error> => {
  const queryResult = useQuery({
    queryKey: ['rejectedUsersReport', format],
    queryFn: () => getRejectedUsersReport({ tournamentId, format }, token),
    enabled: !!token && shouldFetch,
    staleTime: 5 * 60 * 1000
  });

  return queryResult;
};
