import fetcher from '@/lib/axios/axiosFetcher';

export const exportActivityLogs = async (
  token: string,
  tournamentId?: number
): Promise<void> => {
  try {
    const response = await fetcher.get('/api/v1/activity-logs/export', {
      headers: {
        Authorization: `Bearer ${token}`
      },
      params: { tournamentId }
    });

    if (response.status !== 200) {
      throw new Error('Failed to export activity logs');
    }

    console.log('response>>>>', response);

    const url = response.data.filePath;
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'activity-log.xlsx'); // Set default filename
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error: any) {
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }
    throw new Error(error.message || 'Failed to export activity logs');
  }
};
