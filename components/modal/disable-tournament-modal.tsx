import ButtonLoader from '../loaders/ButtonLoader';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type DisableTournamentModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  onConfirm: () => void;
  isPending: boolean;
};

const DisableTournamentModal = ({
  isModalOpen,
  closeModal,
  onConfirm,
  isPending
}: DisableTournamentModalProps) => {
  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Disable Tournament
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          <p>
            Are you sure you want to disable this tournament? This action will prevent any further registrations and updates.
          </p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button onClick={onConfirm} className="w-full">
            {isPending ? <ButtonLoader /> : 'Disable Tournament'}
          </Button>
          <Button variant="faded" onClick={closeModal} className="w-full">
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DisableTournamentModal;
