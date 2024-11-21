import { getUserRegistrationReport } from '@/react-query/api/reports/getUserRegistrationReport';
import { useQuery, UseQueryResult } from '@tanstack/react-query';

interface UseGetUserRegistrationReportOptions {
  tournamentId: any;
  token: string;
  format: 'pdf' | 'csv' | 'excel';
  shouldFetch: boolean;
}

export const useGetUserRegistrationReport = ({
  tournamentId,
  token,
  format,
  shouldFetch
}: UseGetUserRegistrationReportOptions): UseQueryResult<any, Error> => {
  const queryResult = useQuery({
    queryKey: ['userRegistrationReport', format],
    queryFn: () => getUserRegistrationReport({ tournamentId, format }, token),
    enabled: !!token && shouldFetch,
    // staleTime: 5 * 60 * 1000
    staleTime: 0
  });

  return queryResult;
};
