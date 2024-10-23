import fetcher from '@/lib/axios/axiosFetcher';
import { IFormFieldResponse } from '@/interface/form-feilds/getFormFields';

export const getFormFields = async (): Promise<IFormFieldResponse> => {
  try {
    const response = await fetcher.get<IFormFieldResponse>(
      `/api/v1/role-categories/form-fields`
      //   {
      //     headers: {
      //       Authorization: `Bearer ${token}`
      //     }
      //   }
    );

    if (response.status !== 200) {
      throw new Error('Failed to fetch form fields');
    }

    return response.data;
  } catch (error) {
    console.error('Error fetching form fields:', error);
    throw new Error('Failed to fetch form fields');
  }
};
