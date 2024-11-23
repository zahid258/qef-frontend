import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type DisableBadgeModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  onConfirm: () => void;
};

const DisableBadgeModal = ({
  isModalOpen,
  closeModal,
  onConfirm
}: DisableBadgeModalProps) => {
  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Disable Badge Configuration
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          <p>
            Are you sure you want to disable this badge configuration? This
            action cannot be undone.
          </p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button onClick={onConfirm} className="w-full">
            Disable Badge
          </Button>
          <Button variant="faded" onClick={closeModal} className="w-full">
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DisableBadgeModal;
