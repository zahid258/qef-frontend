import fetcher from '@/lib/axios/axiosFetcher';
import { ISingleUserResponse } from '@/interface/users/getUsers';

export const getUserById = async (
  token: string,
  userId: string,
  tournamentId: string
): Promise<ISingleUserResponse> => {
  try {
    const response = await fetcher.get<ISingleUserResponse>(
      `/api/v1/users/${userId}/tournament/${tournamentId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to fetch user');
    }

    return response.data;
  } catch (error) {
    console.error('Error fetching user:', error);
    throw new Error('Failed to fetch user');
  }
};
