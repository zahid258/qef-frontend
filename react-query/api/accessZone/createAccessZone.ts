import fetcher from '@/lib/axios/axiosFetcher';
import { IAccessZone } from '@/interface/access-zone/getAllAccessZone';

export const createAccessZone = async (
  token: string,
  formData: any
): Promise<IAccessZone> => {
  try {
    const response = await fetcher.post<IAccessZone>(
      '/api/v1/access-zone/create',
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      }
    );

    if (response.status !== 201) {
      throw new Error('Failed to create access zone');
    }

    return response.data;
  } catch (error) {
    console.error('Error creating access zone:', error);
    throw new Error('Failed to create access zone');
  }
};
