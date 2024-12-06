import fetcher from '@/lib/axios/axiosFetcher';

export const deleteSubRoleCategory = async (
  token: string,
  subRoleCategoryId: string
): Promise<{ message: string }> => {
  try {
    const response = await fetcher.delete(
      `/api/v1/role-categories/${subRoleCategoryId}/delete-subrole-category`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to delete sub-role category');
    }

    return response.data;
  } catch (error: any) {
    console.error('Error deleting sub-role category:', error);
    throw new Error(
      error.response?.data?.message || 'Failed to delete sub-role category'
    );
  }
};
