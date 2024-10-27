import fetcher from '@/lib/axios/axiosFetcher';
import { IAccessZone } from '@/interface/access-zone/getAllAccessZone';

export const createAccessZone = async (
  token: string,
  tournamentId: string,
  name: string,
  abbreviation?: string,
  icon?: string,
  color?: string,
  requiresApproval: boolean = false,
  isProtected: boolean = false
): Promise<IAccessZone> => {
  try {
    const requestPayload = {
      tournamentId,
      name,
      abbreviation,
      icon,
      color,
      requiresApproval,
      isProtected
    };

    const response = await fetcher.post<IAccessZone>(
      '/api/v1/access-zone/create',
      requestPayload,
      {
        headers: {
          Authorization: `Bearer ${token}`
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
