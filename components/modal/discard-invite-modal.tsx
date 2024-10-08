import Link from 'next/link';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type CreateTournamentModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
};

const DiscardInviteModal = ({
  isModalOpen,
  closeModal
}: CreateTournamentModalProps) => {
  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Invite Super Admin
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          <p>
            Integer auctor lacus lectus nunc purus suscipit. Sit gravida
            pulvinar bibendum gravida erat sed vulputate nulla.
          </p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button
            onClick={closeModal}
            className="w-full bg-red-600 text-white hover:bg-red-900"
          >
            Discard Invite
          </Button>
          <Button
            onClick={closeModal}
            className="w-full bg-gray-200 text-gray-800 hover:bg-gray-300"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DiscardInviteModal;
