import fetcher from '@/lib/axios/axiosFetcher';
import { IUsersResponse } from '@/interface/users/getUsers';

export const getAllUsers = async (
  token: string,
  page: number = 1,
  limit: number = 10,
  search: string = '',
  tournamentId: string,
  roleCategoryId: string,
  subRoleCategoryId: string,
  printed: boolean | undefined,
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
      adminId: adminId
    };

    const response = await fetcher.post<IUsersResponse>(
      `/api/v1/users`,
      requestPayload,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to fetch users');
    }

    const { total, data, ok } = response.data;

    return {
      total,
      page,
      limit,
      data,
      ok
    };
  } catch (error: any) {
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }

    throw new Error(error.message || 'Failed to fetch users');
  }
};
