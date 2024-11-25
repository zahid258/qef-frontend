import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type VerifyIdentityModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  handleSave: () => void;
  zoneId: number | null;
};

const EnableAccessZoneModal = ({
  isModalOpen,
  closeModal,
  handleSave
}: VerifyIdentityModalProps) => {
  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Enable Access Zone
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          <p>
            This will enable this access zone. Are you sure you want to enable
            this access zone?
          </p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button onClick={handleSave} className="w-full">
            Enable access zone
          </Button>
          <Button variant="faded" onClick={closeModal} className="w-full">
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EnableAccessZoneModal;
