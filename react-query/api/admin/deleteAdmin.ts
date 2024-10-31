import fetcher from '@/lib/axios/axiosFetcher';

export const deleteAdminUser = async (
  token: string,
  userId: number | null
): Promise<string> => {
  try {
    const response = await fetcher.delete(`/api/v1/admin/delete/${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (response.status === 200) {
      return 'Admin user successfully deleted.';
    } else {
      throw new Error('Failed to delete user');
    }
  } catch (error) {
    throw new Error((error as Error).message || 'Failed to delete admin user.');
  }
};
