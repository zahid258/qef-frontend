import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getAccessZonesByTournament } from '@/react-query/api/accessZone/getAccessZonesForTourament';
import { IAccessZoneResponse } from '@/interface/access-zone/accessZoneForTournament';

interface UseGetAccessZonesOptions {
  tournamentId: string;
  token: string;
}

export const useGetAccessZones = ({
  tournamentId,
  token
}: UseGetAccessZonesOptions): UseQueryResult<IAccessZoneResponse, Error> => {
  return useQuery({
    queryKey: ['accessZones', tournamentId],
    queryFn: () => getAccessZonesByTournament(tournamentId, token),
    enabled: !!token && !!tournamentId
  });
};
