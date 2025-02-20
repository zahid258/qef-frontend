import { useMutation } from '@tanstack/react-query';
import { exportActivityLogs } from '@/react-query/api/activityLogs/getActivityLogsExcel';

interface UseExportActivityLogsOptions {
  token: string;
}

export const useExportActivityLogs = ({
  token
}: UseExportActivityLogsOptions) => {
  return useMutation({
    mutationFn: (tournamentId?: number) =>
      exportActivityLogs(token, tournamentId)
  });
};
