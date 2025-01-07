import fetcher from '@/lib/axios/axiosFetcher';

export const unassignUsers = async (
  token: string,
  tournamentId: number,
  userIds: number[]
): Promise<{ message: string; error?: string; ok: boolean }> => {
  try {
    const response = await fetcher.post(
      '/api/v1/unassign',
      { tournamentId, userIds },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to unassign users.');
    }

    return {
      message: response.data.message,
      ok: true
    };
  } catch (error) {
    console.error('Error unassigning users:', error);
    throw new Error('Failed to unassign users.');
  }
};
