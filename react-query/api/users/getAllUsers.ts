import fetcher from '@/lib/axios/axiosFetcher';
import { IUsersResponse } from '@/interface/users/getUsers';

export const getAllUsers = async (
  token: string,
  page: number = 1,
  limit: number = 50,
  search: string = '',
  tournamentId?: string,
  roleCategoryId?: string,
  subRoleCategoryId?: string,
  printed?: boolean,
  status?: string,
  adminId?: string
): Promise<IUsersResponse> => {
  try {
    const requestPayload = {
      page,
      limit,
      search,
      tournamentId,
      roleCategoryId,
      subRoleCategoryId,
      printed,
      status,
      adminId,
    };

    const response = await fetcher.post<IUsersResponse>(
      `/api/v1/users`,
      requestPayload,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to fetch users');
    }

    return response.data; 
  } catch (error: any) {
    const errorMessage =
      error.response?.data?.message || error.message || 'Failed to fetch users';
    throw new Error(errorMessage);
  }
};
