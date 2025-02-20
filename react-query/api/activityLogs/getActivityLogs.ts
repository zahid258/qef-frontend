import fetcher from '@/lib/axios/axiosFetcher';

export interface IActivityLog {
  logId: number;
  actionMessage: string;
  activityActionId: number;
  timestamp: string;
  userId: number;
  userName: string;
  roles: string;
  action: string;
  actionColor: string;
  tournamentId: number;
  oldRecordData: Record<string, any> | null;
  newRecordData: Record<string, any> | null;
  userDetails: {
    firstName: string;
    lastName: string;
    roles: string;
  };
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
  actionLabel?: string,
  tournamentId?: number,
  searchQuery?: string
): Promise<IActivityLogsResponse> => {
  try {
    const response = await fetcher.get<IActivityLogsResponse>(
      '/api/v1/activity-logs',
      {
        headers: {
          Authorization: `Bearer ${token}`
        },
        params: { page, limit, actionLabel, tournamentId, searchQuery }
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
