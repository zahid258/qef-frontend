import { getBadgePrintingReport } from '@/react-query/api/reports/getBadgePrintingReport';
import { useQuery, UseQueryResult } from '@tanstack/react-query';

interface UseGetUserRegistrationReportOptions {
  token: string;
  format: 'pdf' | 'csv' | 'excel';
  tournamentId: number;
  shouldFetch: boolean;
}

export const useGetBadgePrintingReport = ({
  token,
  format,
  tournamentId,
  shouldFetch
}: UseGetUserRegistrationReportOptions): UseQueryResult<any, Error> => {
  const queryResult = useQuery({
    queryKey: ['badgePrintingReport', format],
    queryFn: () => getBadgePrintingReport({ format, tournamentId }, token),
    enabled: !!token && shouldFetch,
    staleTime: 0
  });

  return queryResult;
};
