import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getUsersByIds } from '@/react-query/api/users/getUsersByIds';
import { IUsersBatchResponse } from '@/interface/users/mutliUsers';

interface UseGetUsersByIdsOptions {
  token: string;
  userIds: string[];
  tournamentId: string;
}

export const useGetUsersByIds = ({
  token,
  userIds,
  tournamentId
}: UseGetUsersByIdsOptions): UseQueryResult<IUsersBatchResponse, Error> => {
  return useQuery({
    queryKey: ['users', ...userIds],
    queryFn: () => getUsersByIds(token, userIds, tournamentId),
    enabled: !!token && userIds.length > 0
  });
};
