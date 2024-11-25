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
  icon?: File;
  color: string;
  requiresApproval?: boolean;
  isProtected?: boolean;
  removeIcon?: boolean;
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
      requiresApproval = false,
      removeIcon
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
        isProtected,
        removeIcon
      }),
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['accessZones']
      });
    }
  });
};
