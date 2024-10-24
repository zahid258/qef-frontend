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

export const useDeleteAccessZone = (): UseMutationResult<
  string,
  Error,
  UseDeleteAccessZoneOptions
> => {
  const queryClient = useQueryClient();

  return useMutation<string, Error, UseDeleteAccessZoneOptions>({
    mutationKey: ['deleteAccessZone'],
    mutationFn: ({ token, zoneId }) => deleteAccessZone(token, zoneId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['accessZones']
      });
    }
  });
};
