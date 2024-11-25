import fetcher from '@/lib/axios/axiosFetcher';

interface IEditAdminUserRequest {
  userId: number;
  email?: string;
  fullName?: string;
  roleCategoryIds?: number[];
}

export const editAdminUser = async (
  { userId, email, fullName, roleCategoryIds }: IEditAdminUserRequest,
  token: string
) => {
  try {
    const response = await fetcher.patch(
      `/api/v1/admin/edit/${userId}`,
      {
        email,
        fullName,
        roleCategoryIds
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to update admin user');
    }

    return response.data;
  } catch (error) {
    console.error('Error updating admin user:', error);
    throw new Error('Failed to update admin user');
  }
};
