import fetcher from '@/lib/axios/axiosFetcher';

export interface IActivityLog {
  log_id: number;
  user_id: number;
  activity_action_id: number;
  action_message: string;
  old_record_data: Record<string, any> | null; // JSON object
  new_record_data: Record<string, any> | null; // JSON object
  timestamp?: string;
  tournament_id?: number | null;
}

export interface IActivityLogsResponse {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  activityLogs: IActivityLog[];
}

export const getActivityLogs = async (
  token: string,
  page: number = 1,
  limit: number = 10,
  actionLabel?: string
): Promise<IActivityLogsResponse> => {
  try {
    const response = await fetcher.get<IActivityLogsResponse>(
      '/api/v1/activity-logs',
      {
        headers: {
          Authorization: `Bearer ${token}`
        },
        params: { page, limit, actionLabel }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to fetch activity logs');
    }

    return response.data;
  } catch (error: any) {
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }

    throw new Error(error.message || 'Failed to fetch activity logs');
  }
};
