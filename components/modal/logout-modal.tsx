import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type LogoutModalProps = {
  isLogoutModalOpen: boolean;
  closeLogoutModal: () => void;
  confirmLogout: () => void;
};

const LogoutModal = ({
  isLogoutModalOpen,
  closeLogoutModal,
  confirmLogout
}: LogoutModalProps) => {
  return (
    <Dialog open={isLogoutModalOpen} onOpenChange={closeLogoutModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Logout
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          Are you sure you want to logout? You will be returned to the login
          page.
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button onClick={confirmLogout} className="w-full">
            Logout
          </Button>
          <Button variant="faded" onClick={closeLogoutModal} className="w-full">
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LogoutModal;
