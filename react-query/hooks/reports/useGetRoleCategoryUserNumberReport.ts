import { getRoleCategoryUserNumberReport } from '@/react-query/api/reports/getRoleCategoryUserNumberReport';
import { useQuery, UseQueryResult } from '@tanstack/react-query';

interface UseGetUserRegistrationReportOptions {
  token: string;
  format: 'pdf' | 'csv' | 'excel';
  tournamentId: number;
  shouldFetch: boolean;
}

export const useGetRoleCategoryUserNumberReport = ({
  token,
  format,
  tournamentId,
  shouldFetch
}: UseGetUserRegistrationReportOptions): UseQueryResult<any, Error> => {
  const queryResult = useQuery({
    queryKey: ['roleCategoryUserNumberReport', format],
    queryFn: () =>
      getRoleCategoryUserNumberReport({ format, tournamentId }, token),
    enabled: !!token && shouldFetch,
    staleTime: 0
  });

  return queryResult;
};
