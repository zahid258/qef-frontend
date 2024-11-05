import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { setBadgeTemplateActive } from '@/react-query/api/badges/enableBadgeTemplate';

interface UseSetBadgeTemplateStatusOptions {
  token: string;
  templateId: string;
}

export const useSetBadgeTemplateActive = (): UseMutationResult<
  void,
  Error,
  UseSetBadgeTemplateStatusOptions
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['setBadgeTemplateActive'],
    mutationFn: async ({
      token,
      templateId
    }: UseSetBadgeTemplateStatusOptions) =>
      setBadgeTemplateActive(token, templateId),
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['badgeTemplates']
      });
    },
    onError: (error) => {
      console.error('Error setting badge template to active:', error);
    }
  });
};
