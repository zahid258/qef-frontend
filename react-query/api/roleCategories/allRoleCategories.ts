import fetcher from '@/lib/axios/axiosFetcher';

export interface ISubRoleCategory {
  sub_role_category_id: number;
  eng_name: string;
}
export interface IRoleCategory {
  role_category_id: number;
  eng_name: string;
  subRoleCategories: ISubRoleCategory[];
  stats: any[];
}

export interface IRoleCategoriesResponse {
  message: string;
  data: IRoleCategory[];
  ok: boolean;
}

export const getRoleCategories = async (
  token: string,
  tournamentId: string,
  status?: boolean,
  adminId?: string
): Promise<IRoleCategoriesResponse> => {
  try {
    if (!tournamentId) {
      throw new Error('Invalid tournament ID');
    }

    const response = await fetcher.get<IRoleCategoriesResponse>(
      `/api/v1/role-categories/${tournamentId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        },
        params: {
          status: status,
          ...(adminId ? { adminId } : {}),
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to fetch role categories');
    }

    return {
      message: response.data.message,
      data: response.data.data,
      ok: response.data.ok
    };
  } catch (error) {
    console.error('Error fetching role categories:', error);
    throw new Error('Failed to fetch role categories');
  }
};
