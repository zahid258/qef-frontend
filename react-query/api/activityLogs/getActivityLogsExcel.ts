import fetcher from '@/lib/axios/axiosFetcher';

export const exportActivityLogs = async (
  token: string,
  tournamentId?: number
): Promise<void> => {
  try {
    const response = await fetcher.get<Blob>('/api/v1/activity-logs/export', {
      headers: {
        Authorization: `Bearer ${token}`
      },
      params: { tournamentId },
      responseType: 'blob' // Ensure the response is treated as a file
    });

    if (response.status !== 200) {
      throw new Error('Failed to export activity logs');
    }
  } catch (error: any) {
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }
    throw new Error(error.message || 'Failed to export activity logs');
  }
};
