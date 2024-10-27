import fetcher from '@/lib/axios/axiosFetcher';
import { IRoleCategoryDetailsResponse } from '@/interface/role-categories/roleCategoryDetails';

/**
 * Function to fetch role category details by role category ID.
 * @param token - The authorization token
 * @param roleCategoryId - The ID of the role category
 * @returns Role category details response
 */
export const getRoleCategoryDetailsById = async (
  token: string,
  roleCategoryId: string
): Promise<IRoleCategoryDetailsResponse> => {
  try {
    const response = await fetcher.get<IRoleCategoryDetailsResponse>(
      `/api/v1/role-categories/${roleCategoryId}/details`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to fetch role category details');
    }

    return {
      message: response.data.message,
      data: response.data.data,
      ok: response.data.ok
    };
  } catch (error) {
    console.error('Error fetching role category details:', error);
    throw new Error('Failed to fetch role category details');
  }
};
