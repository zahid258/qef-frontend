import ButtonLoader from '../loaders/ButtonLoader';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type EnableTournamentModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  onConfirm: () => void;
  isPending: boolean;
};

const EnableTournamentModal = ({
  isModalOpen,
  closeModal,
  onConfirm,
  isPending
}: EnableTournamentModalProps) => {
  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Enable Tournament
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          <p>
            Are you sure you want to Enable this tournament? This action will
            prevent any further registrations and updates.
          </p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button onClick={onConfirm} className="w-full">
            {isPending ? <ButtonLoader /> : 'Enable Tournament'}
          </Button>
          <Button variant="faded" onClick={closeModal} className="w-full">
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EnableTournamentModal;
