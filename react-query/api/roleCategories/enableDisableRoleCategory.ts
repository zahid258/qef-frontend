import fetcher from '@/lib/axios/axiosFetcher';

interface UpdateRoleCategoryStatusResponse {
  message: string;
  data: {
    roleCategoryId: string;
    status: boolean;
  };
  ok: boolean;
}

export const updateRoleCategoryStatus = async (
  token: string,
  roleCategoryId: string,
  status: boolean
): Promise<{ roleCategoryId: string; status: boolean }> => {
  try {
    const response = await fetcher.patch<UpdateRoleCategoryStatusResponse>(
      `/api/v1/role-categories/${roleCategoryId}/status`,
      { status },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to update role category status.');
    }

    return {
      roleCategoryId: response.data.data.roleCategoryId,
      status: response.data.data.status
    };
  } catch (error) {
    console.error('Error updating role category status:', error);
    throw new Error('Failed to update role category status');
  }
};
