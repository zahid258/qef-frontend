import fetcher from '@/lib/axios/axiosFetcher';
import { IUsersBatchResponse } from '@/interface/users/mutliUsers';

export const getUsersByIds = async (
  token: string,
  userIds: string[],
  tournamentId: string
): Promise<IUsersBatchResponse[]> => {
  try {
    const response = await fetcher.post<IUsersBatchResponse[]>(
      `/api/v1/users/batch`,
      {
        userIds,
        tournamentId
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to fetch users');
    }

    return response.data;
  } catch (error) {
    console.error('Error fetching users:', error);
    throw new Error('Failed to fetch users');
  }
};
