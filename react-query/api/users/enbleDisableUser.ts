import fetcher from '@/lib/axios/axiosFetcher';

interface IEnableDisableUsersRequest {
  userIds: number[]; // Change from userId to userIds (array of user IDs)
  status: 'rejected' | 'approved' | 'pending' | 'disabled' | 'enabled';
  rejectedReason?: string;
  role?: string;
  tournamentId: number | undefined;
}

export const enableDisableUsers = async (
  {
    userIds,
    status,
    rejectedReason,
    role,
    tournamentId
  }: IEnableDisableUsersRequest,
  token: string
) => {
  try {
    const response = await fetcher.patch(
      '/api/v1/users/enable-disable',
      { userIds, status, rejectedReason, role, tournamentId }, // Send an array of user IDs
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to update user statuses');
    }

    return response.data;
  } catch (error: any) {
    console.error('Error updating user statuses:', error);

    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }

    throw new Error(error.message || 'Failed to update user statuses');
  }
};
