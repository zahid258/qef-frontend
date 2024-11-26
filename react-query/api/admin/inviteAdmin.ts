import fetcher from '@/lib/axios/axiosFetcher';

interface IAdminUserResponse {
  message: string;
  status: boolean;
}

export const inviteAdmin = async (
  token: string,
  fullName: string,
  email: string,
  assignedRoles: number[],
  resend?: boolean
): Promise<IAdminUserResponse> => {
  const response = await fetcher.post(
    '/api/v1/admin/invite',
    { fullName, email, assignedRoles, resend },
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};
