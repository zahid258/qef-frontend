import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type EnableBadgeModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  onConfirm: () => void;
};

const EnableBadgeModal = ({
  isModalOpen,
  closeModal,
  onConfirm
}: EnableBadgeModalProps) => {
  const handleConfirm = () => {
    onConfirm();
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Enable Badge Configuration
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          <p>
            Are you sure you want to enable this badge configuration? This will
            make it active and available for use.
          </p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button onClick={handleConfirm} className="w-full">
            Enable Badge
          </Button>
          <Button variant="faded" onClick={closeModal} className="w-full">
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EnableBadgeModal;
