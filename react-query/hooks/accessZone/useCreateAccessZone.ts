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

export const useCreateAccessZone = (): UseMutationResult<
  IAccessZone,
  Error,
  UseCreateAccessZoneOptions
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['createAccessZone'],
    mutationFn: ({
      token,
      tournamentId,
      name,
      abbreviation,
      icon,
      color,
      requiresApproval = false,
      isProtected = false
    }: UseCreateAccessZoneOptions) =>
      createAccessZone(
        token,
        tournamentId,
        name,
        abbreviation,
        icon,
        color,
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
