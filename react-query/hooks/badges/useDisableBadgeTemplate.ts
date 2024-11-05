import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { setBadgeTemplateInactive } from '@/react-query/api/badges/disableBadgeTemplate';

interface UseSetBadgeTemplateStatusOptions {
  token: string;
  templateId: string;
}

export const useSetBadgeTemplateInactive = (): UseMutationResult<
  void,
  Error,
  UseSetBadgeTemplateStatusOptions
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['setBadgeTemplateInactive'],
    mutationFn: async ({
      token,
      templateId
    }: UseSetBadgeTemplateStatusOptions) =>
      setBadgeTemplateInactive(token, templateId),
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['badgeTemplates']
      });
    },
    onError: (error) => {
      console.error('Error setting badge template to inactive:', error);
    }
  });
};
