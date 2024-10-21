import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { deleteAccessZone } from '@/react-query/api/accessZone/deleteAccessZone';

interface UseDeleteAccessZoneOptions {
  token: string;
  zoneId: string;
}

export const useDeleteAccessZone = ({
  token,
  zoneId
}: UseDeleteAccessZoneOptions): UseMutationResult<string, Error> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['deleteAccessZone'],
    mutationFn: () => deleteAccessZone(token, zoneId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['accessZones']
      });
    }
  });
};
