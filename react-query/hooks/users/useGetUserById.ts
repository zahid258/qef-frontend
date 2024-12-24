import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getUserById } from '@/react-query/api/users/getUserById';
import { ISingleUserResponse } from '@/interface/users/getUsers';

interface UseGetUserByIdOptions {
  token: string;
  userId: string;
  tournamentId: string;
}

export const useGetUserById = ({
  token,
  userId,
  tournamentId,
}: UseGetUserByIdOptions): UseQueryResult<ISingleUserResponse, Error> => {
  return useQuery({
    queryKey: ['user', userId],
    queryFn: () => getUserById(token, userId, tournamentId),
    enabled: !!token && userId !== 'undefined' 
  });
};
