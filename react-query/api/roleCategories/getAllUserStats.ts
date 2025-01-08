import fetcher from '@/lib/axios/axiosFetcher';

export interface ISubRoleCategory {
  status: string;
  total_count: string;
  collected_count: string;
  printed_count: string;
  not_printed_count: string;
}

export interface IAllUserResponse {
  message: string;
  data: ISubRoleCategory[];
  ok: boolean;
}

export const getAllUserStats = async (
  token: string,
  tournamentId: string
): Promise<IAllUserResponse> => {
  try {
    if (!tournamentId) {
      throw new Error('Invalid tournament ID');
    }

    const response = await fetcher.get<IAllUserResponse>(
      `/api/v1/role-categories/userStats/${tournamentId}`,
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
      data: response.data.data,
      ok: response.data.ok
    };
  } catch (error) {
    console.error('Error fetching role categories:', error);
    throw new Error('Failed to fetch role categories');
  }
};
