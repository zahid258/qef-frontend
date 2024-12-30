import fetcher from '@/lib/axios/axiosFetcher';

export const registerUserToUnassignedSubRole = async (
  token: string,
  userData: {
    first_name: string;
    last_name: string;
    tournamentId: number | undefined;
  }
): Promise<{ message: string }> => {
  try {
    const response = await fetcher.post<{ message: string }>(
      '/api/v1/form/register-user-to-unassigned-subrole',
      userData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );

    if (response.status !== 201) {
      throw new Error('Failed to register user to unassigned sub-role');
    }

    return response.data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw new Error(
        error.response.data.message ||
          'Failed to register user to unassigned sub-role'
      );
    }

    throw new Error('Failed to register user to unassigned sub-role');
  }
};
