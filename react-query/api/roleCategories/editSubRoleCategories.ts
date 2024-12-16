import fetcher from '@/lib/axios/axiosFetcher';

export const editSubRoleCategory = async ({
  token,
  subRoleCategoryId,
  roleCategoryId,
  engName,
  arbName,
  maxUsers,
  supervisor,
  accessZones
}: {
  token: string;
  subRoleCategoryId: string;
  roleCategoryId: string;
  engName: string;
  arbName: string;
  maxUsers: number;
  supervisor: {
    firstName: string;
    lastName: string;
    email: string;
  };
  accessZones: string[];
}) => {
  try {
    const response = await fetcher.put(
      `/api/v1/role-categories/${subRoleCategoryId}/edit-subrole-category`,
      {
        roleCategoryId,
        engName,
        arbName,
        maxUsers,
        supervisor,
        accessZones
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    return response.data;
  } catch (error: any) {
    console.error('Error updating sub-role category:', error);

    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }

    throw new Error(
      error.message || 'Failed to update subrole category details.'
    );
  }
};
