import { useQuery, UseQueryResult } from '@tanstack/react-query';
import {
  getActivityLogs,
  IActivityLogsResponse
} from '@/react-query/api/activityLogs/getActivityLogs';

interface UseGetActivityLogsOptions {
  token: string;
  page?: number;
  limit?: number;
  actionLabel?: string;
}

export const useGetActivityLogs = ({
  token,
  page = 1,
  limit = 10,
  actionLabel
}: UseGetActivityLogsOptions): UseQueryResult<IActivityLogsResponse, Error> => {
  return useQuery({
    queryKey: ['activityLogs', page, limit, actionLabel],
    queryFn: () => getActivityLogs(token, page, limit, actionLabel),
    enabled: !!token
  });
};
