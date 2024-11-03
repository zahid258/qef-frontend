import fetcher from '@/lib/axios/axiosFetcher';

interface IEditAdminUserRequest {
  userId: number;
  email?: string;
  firstName?: string;
  lastName?: string;
  status?: string;
  assignedCategories?: number[];
}

export const editAdminUser = async (
  {
    userId,
    email,
    firstName,
    lastName,
    status,
    assignedCategories
  }: IEditAdminUserRequest,
  token: string
) => {
  try {
    const response = await fetcher.patch(
      `/api/v1/admin/edit/${userId}`,
      {
        email,
        firstName,
        lastName,
        status,
        assignedCategories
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
