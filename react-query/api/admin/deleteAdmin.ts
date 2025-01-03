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

    if (response.status !== 200) {
      throw new Error(response.data.message || 'Failed to delete user');
    }

    return 'Admin user successfully deleted.';
  } catch (error: any) {
    // Check if the error is from the backend and contains a message
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }

    // If no message from the backend, throw a general error
    throw new Error(error.message || 'Failed to delete user');
  }
};
