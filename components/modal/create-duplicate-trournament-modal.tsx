import Link from 'next/link';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { useDuplicateTournament } from '@/react-query/hooks/tournament/useDuplicateTournament';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

type CreateDuplicateTournamentModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  NextStep: () => void;
  tournamentData: {
    tournamentId: string;
    tournamentName: string;
    tournamentShortName: string;
    location: string;
    startDate: Date;
    endDate: Date;
    token: string;
    duplicateAccessZones: boolean;
    duplicateRoleCategories: boolean;
  };
};

const CreateDuplicateTournamentModal = ({
  isModalOpen,
  closeModal,
  NextStep,
  tournamentData
}: CreateDuplicateTournamentModalProps) => {
  const router = useRouter();
  const {
    mutateAsync: duplicate,
    isPending,
    isError,
    isSuccess
  } = useDuplicateTournament();

  const handleDuplicate = async () => {
    if (
      !tournamentData.tournamentName ||
      !tournamentData.startDate ||
      !tournamentData.endDate
    ) {
      toast.error('Please fill out all required fields.');
      return;
    }

    try {
      await duplicate({
        token: tournamentData.token,
        id: tournamentData.tournamentId,
        official_full_name: tournamentData.tournamentName,
        short_name: tournamentData.tournamentShortName,
        location: tournamentData.location,
        start_date: tournamentData.startDate.toISOString(),
        end_date: tournamentData.endDate.toISOString(),
        duplicateAccessZones: tournamentData.duplicateAccessZones,
        duplicateRoleCategories: tournamentData.duplicateRoleCategories
      });

      toast.success('Tournament duplicated successfully!');
      closeModal();
      router.push('/portal');
    } catch (error) {
      toast.error('Failed to duplicate tournament. Please try again.');
    }
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Duplicate Tournament
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          <ul className="list-disc">
            You are about to duplicate this tournament. Please review the
            following actions that will occur if you proceed:
            <div className="pl-4">
              <li>
                All Users (Admins, Supervisors, Individuals) will be disabled by
                default. You will need to manually reactivate them as required
              </li>
              <li>
                The forms will be copied, and their slugs will automatically be
                updated to match the new tournament&apos;s name to avoid
                conflicts
              </li>
              <li>A new URL will be created for the new Dashboard.</li>
              <li>All users will receive a new unique registration number.</li>
            </div>
            Do you want to proceed with duplicating the tournament?
          </ul>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button
            className="w-full bg-maroon text-white"
            onClick={handleDuplicate}
            disabled={isPending}
          >
            {isPending ? 'Duplicating...' : 'Duplicate tournament'}
          </Button>
          <Button
            onClick={closeModal}
            className="w-full border border-gray-300 bg-white text-black hover:bg-gray-50"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateDuplicateTournamentModal;
