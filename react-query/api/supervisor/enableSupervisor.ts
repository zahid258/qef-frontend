import fetcher from '@/lib/axios/axiosFetcher';

export const enableSupervisor = async (
  token: string,
  supervisorId: number
): Promise<{ message: string }> => {
  try {
    const response = await fetcher.patch<{ message: string }>(
      `/api/v1/supervisors/enable/${supervisorId}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to enable supervisor');
    }

    return response.data;
  } catch (error: any) {
    console.error('Error enabling supervisor:', error);

    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }

    throw new Error(error.message || 'Failed to enable supervisor');
  }
};
