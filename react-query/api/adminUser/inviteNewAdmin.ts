import fetcher from '@/lib/axios/axiosFetcher';

interface IAdminUserResponse {
  message: string;
  status: boolean;
}

export const inviteNewAdmin = async (
  token: string,
  fullName: string,
  email: string,
  resend?: boolean
): Promise<IAdminUserResponse> => {
  const response = await fetcher.post(
    '/api/v1/super-admin/invite',
    { fullName, email, resend },
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};
