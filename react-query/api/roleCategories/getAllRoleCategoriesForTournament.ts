import fetcher from '@/lib/axios/axiosFetcher';
import { IRoleCategoriesResponse } from '@/interface/role-categories/getRoleCategories';

export const getRoleCategoriesByTournament = async (
  token: string,
  tournamentId: string,
  page: number = 1,
  limit: number = 10,
  search?: string,
  adminId?: string,
): Promise<IRoleCategoriesResponse> => {
  try {
    const requestPayload = {
      page,
      limit,
      search,
      adminId: adminId
    };

    const response = await fetcher.post<IRoleCategoriesResponse>(
      `/api/v1/role-categories/${tournamentId}/role-categories`,
      requestPayload,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to fetch role categories');
    }

    return {
      message: response.data.message,
      data: {
        data: response.data.data.data,
        totalItems: response.data.data.totalItems,
        totalPages: response.data.data.totalPages
      },
      ok: response.data.ok
    };
  } catch (error) {
    console.error('Error fetching role categories:', error);
    throw new Error('Failed to fetch role categories');
  }
};
