import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { createBadgeTemplate } from '@/react-query/api/badges/createBadgeTemplate';
import { IBadgeTemplate } from '@/interface/badges/createBadgeTemplate';

interface UseCreateBadgeTemplateOptions {
  token: string;
  formData: any;
}

export const useCreateBadgeTemplate = (): UseMutationResult<
  IBadgeTemplate,
  Error,
  UseCreateBadgeTemplateOptions
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['createBadgeTemplate'],
    mutationFn: async ({ token, formData }: UseCreateBadgeTemplateOptions) =>
      createBadgeTemplate(token, formData),
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['badgeTemplates']
      });
    },
    onError: (error) => {
      console.error('Error creating badge template:', error);
    }
  });
};
