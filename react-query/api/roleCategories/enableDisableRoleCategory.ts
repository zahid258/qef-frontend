import fetcher from '@/lib/axios/axiosFetcher';

interface UpdateRoleCategoryStatusResponse {
  message: string;
  data: {
    roleCategoryId: string;
    status: boolean;
    adminId?: string;
  };
  ok: boolean;
}

export const updateRoleCategoryStatus = async (
  token: string,
  roleCategoryId: string,
  status: boolean,
  adminId?: string
): Promise<{ roleCategoryId: string; status: boolean; adminId?: string }> => {
  try {
    const response = await fetcher.patch<UpdateRoleCategoryStatusResponse>(
      `/api/v1/role-categories/${roleCategoryId}/status`,
      { status, adminId },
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
  } catch (error: any) {
    console.error('Error updating role category status:', error);
    if (error?.status == 403 && error?.response?.data?.message) {
      throw new Error(`${error?.response?.data?.message}`);
    } else {
      throw new Error('Failed to update role category status');
    }
  }
};
