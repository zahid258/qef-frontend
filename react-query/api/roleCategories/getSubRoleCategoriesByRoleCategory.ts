import { ISubrolesResponse } from '@/interface/subrole-category/getSubRoleCategories';
import fetcher from '@/lib/axios/axiosFetcher';

export const getSubrolesByRole = async (
  token: string,
  roleId: string
): Promise<ISubrolesResponse> => {
  try {
    if (!roleId) {
      throw new Error('Invalid role ID');
    }

    const response = await fetcher.get<ISubrolesResponse>(
      `/api/v1/role-categories/${roleId}/subroles-categories/`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to fetch subroles');
    }

    return {
      message: response.data.message,
      data: response.data.data,
      ok: response.data.ok
    };
  } catch (error) {
    console.error('Error fetching subroles:', error);
    throw new Error('Failed to fetch subroles');
  }
};
