import fetcher from '@/lib/axios/axiosFetcher';

export const disableSupervisor = async (
  token: string,
  supervisorId: number
): Promise<{ message: string }> => {
  try {
    const response = await fetcher.patch<{ message: string }>(
      `/api/v1/supervisor/disable/${supervisorId}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to disable supervisor');
    }

    return response.data;
  } catch (error: any) {
    console.error('Error disabling supervisor:', error);

    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }

    throw new Error(error.message || 'Failed to disable supervisor');
  }
};
