import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { createTournament } from '@/react-query/api/tournament/createTournament';
import {
  ICreateTournamentRequest,
  ICreateTournamentResponse
} from '@/interface/createTournament';

interface CreateTournamentVariables extends ICreateTournamentRequest {
  token: string;
}

export const useCreateTournament = (): UseMutationResult<
  ICreateTournamentResponse,
  Error,
  CreateTournamentVariables
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ token, ...requestBody }: CreateTournamentVariables) =>
      createTournament(token, requestBody),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tournaments'] });
    }
  });
};
