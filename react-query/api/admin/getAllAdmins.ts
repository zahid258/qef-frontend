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
  } catch (error) {
    console.error('Error fetching admins:', error);
    throw new Error('Failed to fetch admins');
  }
};
