import fetcher from '@/lib/axios/axiosFetcher';

interface GenerateFormRequest {
  roleCategoryId: string;
  formFields: number[];
}

interface GenerateFormResponse {
  message: string;
  formLink: string;
}

export const generateForm = async (
  roleCategoryId: string,
  formFields: number[],
  token: string
): Promise<GenerateFormResponse> => {
  try {
    const requestPayload: GenerateFormRequest = {
      roleCategoryId,
      formFields
    };

    const response = await fetcher.post<GenerateFormResponse>(
      '/api/v1/form/generate-form',
      requestPayload,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 201) {
      throw new Error('Failed to generate form.');
    }

    return response.data;
  } catch (error: any) {
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }

    throw new Error('Failed to create role category');
  }
};
