import { getUsersCountStatusWise } from '@/react-query/api/roleCategories/getUsersCountStatusWise';
import { useQuery } from '@tanstack/react-query';

export const useGetUserCountStatusWise = ({
  token,
  roleId
}: {
  token: string;
  roleId: number | null;
}) => {
  return useQuery({
    queryKey: ['usersCountStatusWise', roleId],
    queryFn: () => getUsersCountStatusWise(token, roleId!),
    enabled: !!token && !!roleId
  });
};
