import fetcher from '@/lib/axios/axiosFetcher';

interface IUpdateCollectedStatusRequest {
  userId: number | undefined;
  subRoleCategoryId: number | undefined;
  collectedStatus: boolean;
}

export const updateCollectedStatus = async (
  { userId, subRoleCategoryId, collectedStatus }: IUpdateCollectedStatusRequest,
  token: string
) => {
  try {
    const response = await fetcher.post(
      '/api/v1/users/update-collected-status',
      { userId, subRoleCategoryId, collectedStatus },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to update collected status');
    }

    return response.data;
  } catch (error: any) {
    console.error('Error updating collected status:', error);
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }
    throw new Error(error.message || 'Failed to update collected status');
  }
};
