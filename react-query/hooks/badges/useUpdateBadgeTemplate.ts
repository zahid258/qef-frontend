import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { updateBadgeTemplate } from '@/react-query/api/badges/updateBadgeTemplate'; // Ensure this points to the correct file
import { IBadgeTemplate } from '@/interface/badges/createBadgeTemplate';

interface UseUpdateBadgeTemplateOptions {
  token: string;
  templateId: string;
  formData: any;
}

export const useUpdateBadgeTemplate = (): UseMutationResult<
  IBadgeTemplate,
  Error,
  UseUpdateBadgeTemplateOptions
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['updateBadgeTemplate'],
    mutationFn: async ({
      token,
      templateId,
      formData
    }: UseUpdateBadgeTemplateOptions) =>
      updateBadgeTemplate(token, templateId, formData),
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['badgeTemplates']
      });
    },
    onError: (error) => {
      console.error('Error updating badge template:', error);
    }
  });
};
