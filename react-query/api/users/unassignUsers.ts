import fetcher from '@/lib/axios/axiosFetcher';

export const unassignUsers = async (
  token: string,
  tournamentId: number,
  userIds: number[]
): Promise<{ message: string; error?: string; ok: boolean }> => {
  try {
    const response = await fetcher.post(
      '/api/v1/users/unassign',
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
  } catch (error: any) {
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }

    throw new Error(error.message || 'Failed to delete user(s).');
  }
};
