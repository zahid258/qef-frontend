import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getUserById } from '@/react-query/api/users/getUserById';
import { ISingleUserResponse } from '@/interface/users/getUsers';

interface UseGetUserByIdOptions {
  token: string;
  userId: string;
}

export const useGetUserById = ({
  token,
  userId
}: UseGetUserByIdOptions): UseQueryResult<ISingleUserResponse, Error> => {
  return useQuery({
    queryKey: ['user', userId],
    queryFn: () => getUserById(token, userId),
    enabled: !!token && !!userId
  });
};
