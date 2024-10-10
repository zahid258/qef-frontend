import fetcher from '@/lib/axios/axiosFetcher';

interface LoginResponse {
  token: string;
  success: boolean;
}

export const loginUser = async (data: {
  email: string;
  password: string;
}): Promise<LoginResponse> => {
  const response = await fetcher.post<LoginResponse>(
    '/api/v1/auth/login',
    data
  );

  if (response.status !== 200) {
    throw new Error('Failed to log in');
  }

  return response.data;
};
