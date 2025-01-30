import { Tournament } from '@/constants/dashboard';
import fetcher from '@/lib/axios/axiosFetcher';

interface IEnableDisableAdminRequest {
  userId: number;
  status: 'rejected' | 'approved' | 'pending' | 'disabled';
  rejectedReason?: string;
  role?: string;
  subRoleCategoryId?: number;
  tournamentId: number | undefined;
}

export const enableDisableUser = async (
  {
    userId,
    status,
    rejectedReason,
    role,
    subRoleCategoryId,
    tournamentId
  }: IEnableDisableAdminRequest,
  token: string
) => {
  try {
    const response = await fetcher.patch(
      '/api/v1/users/enable-disable',
      { userId, status, rejectedReason, role, subRoleCategoryId, tournamentId },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to update admin user status');
    }

    return response.data;
  } catch (error: any) {
    console.error('Error updating admin user status:', error);

    // Check if the error is from the backend and contains a message
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }

    // If no message from the backend, throw a general error
    throw new Error(error.message || 'Failed to update user status');
  }
};
