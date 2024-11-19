import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { duplicateTournament } from '@/react-query/api/tournament/duplicateTournament';
import {
  IDuplicateTournamentRequest,
  IDuplicateTournamentResponse
} from '@/interface/duplicateTournament';

interface DuplicateTournamentVariables extends IDuplicateTournamentRequest {
  token: string;
  id: string;
}

export const useDuplicateTournament = (): UseMutationResult<
  IDuplicateTournamentResponse,
  Error,
  DuplicateTournamentVariables
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ token, id, ...requestBody }: DuplicateTournamentVariables) =>
      duplicateTournament(token, id, requestBody),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tournaments'] });
    }
  });
};
