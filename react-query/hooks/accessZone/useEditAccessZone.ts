import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { editAccessZone } from '@/react-query/api/accessZone/editAccessZone';
import { IAccessZone } from '@/interface/access-zone/getAllAccessZone';

interface UseEditAccessZoneOptions {
  token: string;
  id: string;
  tournamentId: string;
  name: string;
  abbreviation?: string;
  icon?: string;
  color?: string;
  requiresApproval?: boolean;
  isProtected?: boolean;
}

export const useEditAccessZone = ({
  token,
  id,
  tournamentId,
  name,
  abbreviation,
  icon,
  isProtected = false,
  requiresApproval = false // Assuming requiresApproval can also be optional
}: UseEditAccessZoneOptions): UseMutationResult<IAccessZone, Error> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['editAccessZone', id, name],
    mutationFn: () =>
      editAccessZone({
        token,
        id,
        tournamentId,
        name,
        abbreviation,
        icon,
        requiresApproval,
        isProtected
      }),
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['accessZones']
      });
    }
  });
};
