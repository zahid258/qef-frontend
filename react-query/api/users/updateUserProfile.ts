import {
  IUpdateUserProfilePayload,
  IUpdateUserProfileResponse
} from '@/interface/users/updateUserProfile';
import fetcher from '@/lib/axios/axiosFetcher';

export const updateUserProfile = async (
  token: string,
  userId: number,
  userData: IUpdateUserProfilePayload
): Promise<IUpdateUserProfileResponse> => {
  try {
    const response = await fetcher.put<IUpdateUserProfileResponse>(
      `/api/v1/users/${userId}/update-profile`,
      userData,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to update user profile.');
    }

    return {
      message: response.data.message,
      ok: true
    };
  } catch (error) {
    console.error('Error updating user profile:', error);
    throw new Error('Failed to update user profile.');
  }
};
