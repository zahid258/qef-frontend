import { getUserRegistrationReport } from '@/react-query/api/reports/getUserRegistrationReport';
import { useQuery, UseQueryResult } from '@tanstack/react-query';

interface UseGetUserRegistrationReportOptions {
  token: string;
  format: 'pdf' | 'csv' | 'excel';
  shouldFetch: boolean;
}

export const useGetUserRegistrationReport = ({
  token,
  format,
  shouldFetch
}: UseGetUserRegistrationReportOptions): UseQueryResult<any, Error> => {
  const queryResult = useQuery({
    queryKey: ['userRegistrationReport', format],
    queryFn: () => getUserRegistrationReport({ format }, token),
    enabled: !!token && shouldFetch,
    staleTime: 5 * 60 * 1000
  });

  return queryResult;
};
