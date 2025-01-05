import fetcher from '@/lib/axios/axiosFetcher';
import { IAdminUsersResponse } from '@/interface/admin/getAllAdmins';

export const getAllAdmins = async (
  token: string,
  tournamentId?: number,
  page: number = 1,
  limit: number = 10,
  search?: string
): Promise<IAdminUsersResponse> => {
  try {
    const requestPayload = {
      tournamentId,
      page,
      limit,
      search
    };

    const response = await fetcher.post<IAdminUsersResponse>(
      `/api/v1/admin/all-admin-user`,
      requestPayload,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to fetch admins');
    }

    const { total, data } = response.data.adminUsers;

    return {
      adminUsers: {
        total,
        page,
        limit,
        data
      },
      ok: response.data.ok
    };
  } catch (error: any) {
    // Check if the error is from the backend and contains a message
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }

    // If no message from the backend, throw a general error
    throw new Error(error.message || 'Failed to fetch admins');
  }
};
