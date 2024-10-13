import fetcher from '@/lib/axios/axiosFetcher';

interface IEnableDisableAdminRequest {
  userId: number;
  status: 'approved' | 'pending';
}

export const enableDisableAdminUser = async (
  { userId, status }: IEnableDisableAdminRequest,
  token: string
) => {
  try {
    const response = await fetcher.patch(
      '/api/v1/super-admin/enable-disable',
      { userId, status },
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
