import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getFormFields } from '@/react-query/api/formFields/getFormFields';
import { IFormFieldResponse } from '@/interface/form-feilds/getFormFields';

export const useGetFormFields = (): UseQueryResult<
  IFormFieldResponse,
  Error
> => {
  return useQuery<IFormFieldResponse, Error>({
    queryKey: ['formFields'],
    queryFn: getFormFields
  });
};
