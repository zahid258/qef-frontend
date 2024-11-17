import {
  ICreateUserPayload,
  ICreateUserResponse,
  ICreateUsersPayload
} from '@/interface/users/createUser';
import fetcher from '@/lib/axios/axiosFetcher';

export const createUsers = async (
  token: string,
  userData: ICreateUsersPayload
): Promise<ICreateUserResponse> => {
  try {
    const response = await fetcher.post<ICreateUserResponse>(
      '/api/v1/form/register-users',
      userData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      }
    );

    if (response.status !== 201) {
      throw new Error('Failed to create new user.');
    }

    return {
      message: response.data.message,
      error: response.data.error,
      ok: true
    };
  } catch (error) {
    console.error('Error creating user:', error);
    throw new Error('Failed to create new user.');
  }
};
