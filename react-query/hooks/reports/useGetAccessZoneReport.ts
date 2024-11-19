import { getAccessZoneReport } from '@/react-query/api/reports/getAccessZoneReport';
import { getBadgePrintingReport } from '@/react-query/api/reports/getBadgePrintingReport';
import { useQuery, UseQueryResult } from '@tanstack/react-query';

interface UseGetUserRegistrationReportOptions {
  token: string;
  format: 'pdf' | 'csv' | 'excel';
  tournamentId: number;
  type: number;
  shouldFetch: boolean;
}

export const useGetAccessZoneReport = ({
  token,
  format,
  tournamentId,
  type,
  shouldFetch
}: UseGetUserRegistrationReportOptions): UseQueryResult<any, Error> => {
  const queryResult = useQuery({
    queryKey: ['userRegistrationReport', format],
    queryFn: () => getAccessZoneReport({ format, tournamentId, type }, token),
    enabled: !!token && shouldFetch,
    staleTime: 5 * 60 * 1000
  });

  return queryResult;
};
