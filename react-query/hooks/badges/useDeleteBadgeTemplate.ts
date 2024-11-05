import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { deleteBadgeTemplate } from '@/react-query/api/badges/deleteBadgeTemplate';

interface UseDeleteBadgeTemplateOptions {
  token: string;
  templateId: string;
}

export const useDeleteBadgeTemplate = (): UseMutationResult<
  void,
  Error,
  UseDeleteBadgeTemplateOptions
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['deleteBadgeTemplate'],
    mutationFn: async ({ token, templateId }: UseDeleteBadgeTemplateOptions) =>
      deleteBadgeTemplate(token, templateId),
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['badgeTemplates']
      });
    },
    onError: (error) => {
      console.error('Error deleting badge template:', error);
    }
  });
};
