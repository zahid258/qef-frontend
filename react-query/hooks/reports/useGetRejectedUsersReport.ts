import { getRejectedUsersReport } from '@/react-query/api/reports/getRejectedUsersReport';
import { useQuery, UseQueryResult } from '@tanstack/react-query';

interface UseGetRejectedUsersReportOptions {
  token: string;
  format: 'pdf' | 'csv' | 'excel';
  shouldFetch: boolean;
}

export const useGetRejectedUsersReport = ({
  token,
  format,
  shouldFetch
}: UseGetRejectedUsersReportOptions): UseQueryResult<any, Error> => {
  const queryResult = useQuery({
    queryKey: ['rejectedUsersReport', format],
    queryFn: () => getRejectedUsersReport({ format }, token),
    enabled: !!token && shouldFetch,
    staleTime: 5 * 60 * 1000
  });

  return queryResult;
};
