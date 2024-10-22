import fetcher from '@/lib/axios/axiosFetcher';
import { IAccessZone } from '@/interface/access-zone/getAllAccessZone';

interface UpdateAccessZoneStatusResponse {
  statusCode: number;
  accessZone: IAccessZone;
}

export const updateAccessZoneStatus = async (
  token: string,
  zoneId: string,
  status: string
): Promise<IAccessZone> => {
  try {
    const response = await fetcher.post<UpdateAccessZoneStatusResponse>(
      `/api/v1/access-zone/update-status`,
      { id: zoneId, status },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to update access zone status');
    }

    return response.data.accessZone;
  } catch (error) {
    console.error('Error updating access zone status:', error);
    throw new Error('Failed to update access zone status');
  }
};
