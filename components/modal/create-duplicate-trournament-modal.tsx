import Link from 'next/link';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { useDuplicateTournament } from '@/react-query/hooks/tournament/useDuplicateTournament';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

type CreateDuplicateTournamentModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  onDuplicate: () => void;
};

const CreateDuplicateTournamentModal = ({
  isModalOpen,
  closeModal,
  onDuplicate
}: CreateDuplicateTournamentModalProps) => {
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
          <Button className="w-full bg-maroon text-white" onClick={onDuplicate}>
            Duplicate tournament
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
