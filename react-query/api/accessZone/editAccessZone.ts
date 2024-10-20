import fetcher from '@/lib/axios/axiosFetcher';
import { IAccessZone } from '@/interface/access-zone/getAllAccessZone';

export const editAccessZone = async (
  token: string,
  id: string,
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
      id,
      tournamentId,
      name,
      abbreviation,
      icon,
      requiresApproval,
      isProtected
    };

    const response = await fetcher.post<IAccessZone>(
      '/api/v1/access-zone/edit',
      requestPayload,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to edit access zone');
    }

    return response.data;
  } catch (error) {
    console.error('Error editing access zone:', error);
    throw new Error('Failed to edit access zone');
  }
};
