import fetcher from '@/lib/axios/axiosFetcher';

export async function getUsersCountStatusWise(
  token: string,
  roleId: number | null
) {
  try {
    const response = await fetcher.get<any>(
      `/api/v1/role-categories/${roleId}/users-count-status-wise/`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
    if (response.status !== 200) {
      throw new Error('Failed to fetch users count');
    }
    return {
      message: response.data.message,
      data: response.data.data,
      ok: response.data.ok
    };
  } catch (e) {
    throw new Error('Error fetching users count');
  }
}
