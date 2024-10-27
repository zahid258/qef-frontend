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
  color: string;
  requiresApproval?: boolean;
  isProtected?: boolean;
}

export const useEditAccessZone = (): UseMutationResult<
  IAccessZone,
  Error,
  UseEditAccessZoneOptions
> => {
  const queryClient = useQueryClient();

  return useMutation<IAccessZone, Error, UseEditAccessZoneOptions>({
    mutationKey: ['editAccessZone'],
    mutationFn: ({
      token,
      id,
      tournamentId,
      name,
      abbreviation,
      icon,
      color,
      isProtected = false,
      requiresApproval = false
    }: UseEditAccessZoneOptions) =>
      editAccessZone({
        token,
        id,
        tournamentId,
        name,
        abbreviation,
        icon,
        color,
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
