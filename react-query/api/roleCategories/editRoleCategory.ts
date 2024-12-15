import fetcher from '@/lib/axios/axiosFetcher';

export const editRoleCategory = async ({
  token,
  roleCategoryId,
  engName,
  arbName,
  adminIds
}: {
  token: string;
  roleCategoryId: string;
  engName: string;
  arbName: string;
  adminIds: string[];
}) => {
  try {
    const response = await fetcher.put(
      `/api/v1/role-categories/${roleCategoryId}/edit-role-category`,
      {
        engName,
        arbName,
        adminIds
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    return response.data;
  } catch (error: any) {
    console.error('Error updating role category:', error);

    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }

    throw new Error(error.message || 'Failed to update role category details.');
  }
};
