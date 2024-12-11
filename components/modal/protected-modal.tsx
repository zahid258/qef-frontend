import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type VerifyIdentityModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
};

const ProtectedModal = ({
  isModalOpen,
  closeModal
}: VerifyIdentityModalProps) => {
  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Require Super Admin Access
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          <p>
            This individual has been assigned to a Protected Access zone .you do not
            have permission to approve this individual into the tournament.
          </p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button variant="faded" onClick={closeModal} className="w-full">
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProtectedModal;
