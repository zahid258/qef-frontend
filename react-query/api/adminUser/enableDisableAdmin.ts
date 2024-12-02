import fetcher from '@/lib/axios/axiosFetcher';

interface IEnableDisableAdminRequest {
  userId: number;
  status: 'rejected' | 'approved' | 'pending' | 'disabled';
  rejectedReason?: string;
}

export const enableDisableAdminUser = async (
  { userId, status, rejectedReason }: IEnableDisableAdminRequest,
  token: string
) => {
  try {
    const response = await fetcher.patch(
      '/api/v1/super-admin/enable-disable',
      { userId, status, rejectedReason },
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
  } catch (error) {
    console.error('Error updating admin user status:', error);
    throw new Error('Failed to update admin user status');
  }
};
