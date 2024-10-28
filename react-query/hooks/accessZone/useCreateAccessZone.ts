import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { createAccessZone } from '@/react-query/api/accessZone/createAccessZone';
import { IAccessZone } from '@/interface/access-zone/getAllAccessZone';

interface UseCreateAccessZoneOptions {
  token: string;
  formData: FormData;
}

export const useCreateAccessZone = (): UseMutationResult<
  IAccessZone,
  Error,
  UseCreateAccessZoneOptions
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['createAccessZone'],
    mutationFn: async ({ token, formData }: UseCreateAccessZoneOptions) =>
      createAccessZone(token, formData),
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['accessZones']
      });
    }
  });
};
