import fetcher from '@/lib/axios/axiosFetcher';
import { IAdminUserResponse } from '@/interface/super-admin/getAllAdminUser';

export const getAdminUsers = async (
  token: string,
  tournamentId: string
): Promise<IAdminUserResponse> => {
  try {
    const response = await fetcher.get<IAdminUserResponse>('/api/v1/admin', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: {
        tournamentId, // Add tournamentId as query parameter
      },
    });

    if (response.status !== 200) {
      throw new Error('Failed to fetch admin users');
    }

    return response.data;
  } catch (error) {
    console.error('Error fetching admin users:', error);
    throw new Error('Failed to fetch admin users');
  }
};
