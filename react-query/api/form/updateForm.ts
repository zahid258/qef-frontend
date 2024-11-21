import fetcher from '@/lib/axios/axiosFetcher';

interface GenerateFormRequest {
  roleCategoryId: string;
  formFields: number[];
}

interface GenerateFormResponse {
  message: string;
  formLink: string;
}

export const updateForm = async (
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
      '/api/v1/form/update-form',
      requestPayload,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 201) {
      throw new Error('Failed to update form.');
    }

    return response.data;
  } catch (error) {
    console.error('Error updating form:', error);
    throw new Error('Failed to update form.');
  }
};
