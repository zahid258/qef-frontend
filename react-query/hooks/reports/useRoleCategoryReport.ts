import { getRoleCategoryReport } from '@/react-query/api/reports/getRoleCategoryReport';
import { getBadgePrintingReport } from '@/react-query/api/reports/getBadgePrintingReport';
import { useQuery, UseQueryResult } from '@tanstack/react-query';

interface UseGetUserRegistrationReportOptions {
  token: string;
  format: 'pdf' | 'csv' | 'excel';
  tournamentId: number;
  type: number;
  shouldFetch: boolean;
}

export const useGetRoleCategoryReport = ({
  token,
  format,
  tournamentId,
  type,
  shouldFetch
}: UseGetUserRegistrationReportOptions): UseQueryResult<any, Error> => {
  const queryResult = useQuery({
    queryKey: ['userRegistrationReport', format],
    queryFn: () => getRoleCategoryReport({ format, tournamentId, type }, token),
    enabled: !!token && shouldFetch,
    staleTime: 5 * 60 * 1000
  });

  return queryResult;
};
