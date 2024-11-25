import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type VerifyIdentityModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  handleSave: () => void;
};

const SaveAccessZoneModal = ({
  isModalOpen,
  closeModal,
  handleSave
}: VerifyIdentityModalProps) => {
  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Save Access Zone Changes
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          <p>
            You have updated this access zone with new information. Are you sure
            you want to save these changes?
          </p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button onClick={handleSave} className="w-full">
            Save Changes
          </Button>
          <Button variant="faded" onClick={closeModal} className="w-full">
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SaveAccessZoneModal;
