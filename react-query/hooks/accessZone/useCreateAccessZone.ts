import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { createAccessZone } from '@/react-query/api/accessZone/createAccessZone';
import { IAccessZone } from '@/interface/access-zone/getAllAccessZone';

interface UseCreateAccessZoneOptions {
  token: string;
  tournamentId: string;
  name: string;
  abbreviation?: string;
  icon?: string;
  color?: string;
  file?: File;
  requiresApproval?: boolean;
  isProtected?: boolean;
}

export const useCreateAccessZone = ({
  token,
  tournamentId,
  name,
  abbreviation,
  icon,
  requiresApproval = false,
  isProtected = false
}: UseCreateAccessZoneOptions): UseMutationResult<IAccessZone, Error> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['createAccessZone', tournamentId, name],
    mutationFn: () =>
      createAccessZone(
        token,
        tournamentId,
        name,
        abbreviation,
        icon,
        requiresApproval,
        isProtected
      ),
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['accessZones']
      });
    }
  });
};
