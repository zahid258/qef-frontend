import {
  ICreateUserPayload,
  ICreateUserResponse
} from '@/interface/users/createUser';
import fetcher from '@/lib/axios/axiosFetcher';

export const createUser = async (
  token: string,
  userData: ICreateUserPayload
): Promise<ICreateUserResponse> => {
  try {
    const response = await fetcher.post<ICreateUserResponse>(
      '/api/v1/users/create',
      userData,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 201 && response.status !== 200) {
      throw new Error('Failed to create new user.');
    }

    return {
      message: response.data.message,
      error: [],
      ok: true
    };
  } catch (error) {
    console.error('Error creating user:', error);
    throw new Error('Failed to create new user.');
  }
};
