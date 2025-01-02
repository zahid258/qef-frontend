import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getFormFieldsForRoleCategory } from '@/react-query/api/form/getFormByRoleCategoryId';
import { IFormFieldsResponse } from '@/interface/form-feilds/form';

interface UseGetFormFieldsForRoleCategoryOptions {
  roleCategoryId: number;
}

export const useGetFormFieldsForRoleCategory = ({
  roleCategoryId
}: UseGetFormFieldsForRoleCategoryOptions): UseQueryResult<
  IFormFieldsResponse,
  Error
> => {
  return useQuery({
    queryKey: ['formFields', roleCategoryId],
    queryFn: () => getFormFieldsForRoleCategory(roleCategoryId),
    enabled: !!roleCategoryId,
    staleTime: 1000 * 60 * 10
  });
};
