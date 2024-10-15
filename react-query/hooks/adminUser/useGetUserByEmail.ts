import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getUserByEmail } from '@/react-query/api/adminUser/getUserByEmail';

interface UseGetUserByEmail {
  token: string;
  email: string;
}

interface ISingleUserResponse {
  first_name: string;
  last_name: string;
  created_on: string;
  role: string;
  email: string;
  ok: boolean;
}

export const useGetUserByEmail = ({
  token,
  email
}: UseGetUserByEmail): UseQueryResult<ISingleUserResponse, Error> => {
  return useQuery({
    queryKey: ['adminUsers'],
    queryFn: () => getUserByEmail(token, email),
    enabled: !!token
  });
};
