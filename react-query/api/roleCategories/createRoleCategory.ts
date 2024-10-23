import fetcher from '@/lib/axios/axiosFetcher';

interface IAdmin {
  user_id: number;
  first_name: string;
  last_name: string;
}

interface IRoleCategory {
  roleCategoryId: number;
  engName: string;
  arbName: string;
  admins: IAdmin[];
}

interface ICreateRoleCategoryResponse {
  ok: boolean;
  message: string;
  data: IRoleCategory;
}

export const createRoleCategory = async (
  token: string,
  tournamentId: string,
  engName: string,
  arbName: string,
  adminIds: string[]
): Promise<ICreateRoleCategoryResponse> => {
  try {
    const requestPayload = {
      tournamentId,
      engName,
      arbName,
      adminIds
    };

    const response = await fetcher.post<ICreateRoleCategoryResponse>(
      '/api/v1/role-categories/create-role-category',
      requestPayload,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    console.log('Response from createRoleCategory:', response);

    if (response.status !== 201) {
      throw new Error('Failed to create role category');
    }

    return response.data;
  } catch (error) {
    console.error('Error creating role category:', error);
    throw new Error(
      error instanceof Error ? error.message : 'Failed to create role category'
    );
  }
};
