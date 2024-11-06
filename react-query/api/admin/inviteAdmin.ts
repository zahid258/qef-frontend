import fetcher from '@/lib/axios/axiosFetcher';

interface IAdminUserResponse {
  message: string;
  status: boolean;
}

export const inviteAdmin = async (
  token: string,
  fullName: string,
  email: string,
  assignedRoles: number[]
): Promise<IAdminUserResponse> => {
  const response = await fetcher.post(
    '/api/v1/admin/invite',
    { fullName, email, assignedRoles },
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};
