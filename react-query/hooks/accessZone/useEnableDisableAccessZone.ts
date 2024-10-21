import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { updateAccessZoneStatus } from '@/react-query/api/accessZone/enableDisableAccessZone';
import { IAccessZone } from '@/interface/access-zone/getAllAccessZone';

interface UseUpdateAccessZoneStatusOptions {
  token: string;
  zoneId: string;
  status: string;
}

export const useUpdateAccessZoneStatus = ({
  token,
  zoneId,
  status
}: UseUpdateAccessZoneStatusOptions): UseMutationResult<IAccessZone, Error> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['updateAccessZoneStatus', zoneId, status],
    mutationFn: () => updateAccessZoneStatus(token, zoneId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['accessZones']
      });
    }
  });
};
