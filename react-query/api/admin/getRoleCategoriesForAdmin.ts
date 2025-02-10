import fetcher from '@/lib/axios/axiosFetcher';

export interface IRoleCategoriesResponse {
  roleCategoriesInfo: {
    roleCategoryId: number;
    roleCategoryName: string;
    subRoleCategoryCount: number;
    subRoleCategories: {
      subRoleCategoryId: number;
      subRoleCategoryName: string;
    }[];
  }[];
}

export const getRoleCategoriesForAdmin = async (
  adminId: number,
  tournamentId: number | undefined,
  token: string
): Promise<IRoleCategoriesResponse> => {
  try {
    const response = await fetcher.get<IRoleCategoriesResponse>(
      `/api/v1/admin/role-category-info`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        },
        params: { adminId, tournamentId }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to fetch role categories');
    }

    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch role categories');
  }
};
