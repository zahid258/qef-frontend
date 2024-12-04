import {
  ICreateSubRoleCategoryResponse,
  ISupervisor
} from '@/interface/subrole-category/createSubRoleCategory';
import fetcher from '@/lib/axios/axiosFetcher';

export const createSubRoleCategory = async (
  token: string,
  roleCategoryId: number,
  engName: string,
  arbName: string,
  maxUsers: number,
  supervisor: ISupervisor,
  accessZones: string[]
): Promise<ICreateSubRoleCategoryResponse> => {
  try {
    const requestPayload = {
      roleCategoryId,
      engName,
      arbName,
      maxUsers,
      supervisor,
      accessZones
    };

    const response = await fetcher.post<ICreateSubRoleCategoryResponse>(
      '/api/v1/role-categories/create-subrole-category',
      requestPayload,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    console.log('Response from createSubRoleCategory:', response);

    if (response.status !== 201) {
      throw new Error('Failed to create sub-role category');
    }

    return response.data;
  } catch (error: any) {
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }

    throw new Error('Failed to create role category');
  }
};
