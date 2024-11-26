import fetcher from '@/lib/axios/axiosFetcher';
import { IAdminUserResponse } from '@/interface/super-admin/getAllAdminUser';

export const getSuperAdminUsers = async (
  token: string
): Promise<IAdminUserResponse> => {
  try {
    const response = await fetcher.get<IAdminUserResponse>(
      '/api/v1/super-admin/admin-users',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to fetch super admin users');
    }

    return response.data;
  } catch (error) {
    console.error('Error fetching super admin users:', error);
    throw new Error('Failed to fetch super admin users');
  }
};
