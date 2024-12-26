import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getAllBadgeTemplates } from '@/react-query/api/badges/getBadgeTemplates';
import { GetBadgeTemplatesResponse } from '@/interface/badges/getBadgeTemplates';

export const useGetAllBadgeTemplates = (
  tournamentId: number | undefined,
  token: string
): UseQueryResult<GetBadgeTemplatesResponse, Error> => {
  return useQuery({
    queryKey: ['badgeTemplates', tournamentId],
    queryFn: () => getAllBadgeTemplates(tournamentId, token)
  });
};
