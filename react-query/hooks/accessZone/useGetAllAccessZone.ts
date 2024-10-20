import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getAllAccessZones } from '@/react-query/api/accessZone/getAllAccessZone';
import { IAccessZoneResponse } from '@/interface/access-zone/getAllAccessZone';

interface UseGetAllAccessZonesOptions {
  token: string;
  tournamentId: string;
  page?: number;
  limit?: number;
  name?: string;
}

export const useGetAllAccessZones = ({
  token,
  tournamentId,
  page = 1,
  limit = 10,
  name
}: UseGetAllAccessZonesOptions): UseQueryResult<IAccessZoneResponse, Error> => {
  return useQuery({
    queryKey: ['accessZones', tournamentId, page, limit, name],
    queryFn: () => getAllAccessZones(token, tournamentId, page, limit, name),
    enabled: !!token && !!tournamentId
  });
};
