import fetcher from '@/lib/axios/axiosFetcher';

export const deleteRoleCategory = async (
  token: string,
  roleCategoryId: string
): Promise<{ message: string }> => {
  try {
    const response = await fetcher.delete(
      `/api/v1/role-categories/${roleCategoryId}/delete-role-category`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to delete role category');
    }

    return response.data;
  } catch (error) {
    console.error('Error deleting role category:', error);
    throw new Error(
      error instanceof Error ? error.message : 'Failed to delete role category'
    );
  }
};
