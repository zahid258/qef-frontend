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
  resend?: boolean,
  tournamentId?: number
): Promise<IAdminUserResponse> => {
  try {
    const response = await fetcher.post(
      '/api/v1/admin/invite',
      { fullName, email, assignedRoles, resend, tournamentId },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    return response.data;
  } catch (error: any) {
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }

    throw new Error(error.message || 'Failed to invite admin');
  }
};
