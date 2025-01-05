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
  } catch (error: any) {
    // Check if the error is from the backend and contains a message
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }

    // If no message from the backend, throw a general error
    throw new Error(error.message || 'Failed to fetch super admin users');
  }
};
