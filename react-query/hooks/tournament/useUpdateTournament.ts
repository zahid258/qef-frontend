import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { updateTournamentById } from '@/react-query/api/tournament/updateTournamentById';
import {
  ICreateTournamentResponse,
  IUpdateTournamentRequest
} from '@/interface/createTournament';

interface CreateTournamentVariables extends IUpdateTournamentRequest {
  token: string;
}

export const useUpdateTournament = (): UseMutationResult<
  ICreateTournamentResponse,
  Error,
  CreateTournamentVariables
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ token, ...requestBody }: CreateTournamentVariables) =>
      updateTournamentById(token, requestBody),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tournaments'] });
    }
  });
};
