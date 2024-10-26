import { IFormFieldsResponse } from '@/interface/form-feilds/form';
import fetcher from '@/lib/axios/axiosFetcher';

export const getFormFieldsForRoleCategory = async (
  roleCategoryId: string
): Promise<IFormFieldsResponse> => {
  try {
    const response = await fetcher.get<IFormFieldsResponse>(
      `/api/v1/form/${roleCategoryId}`
    );

    if (response.status !== 200) {
      throw new Error('Failed to fetch form.');
    }

    return response.data;
  } catch (error) {
    console.error('Error fetching form:', error);
    throw new Error('Failed to fetch form.');
  }
};
