import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type InviteSuperAdminModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  onInvite: () => void;
};

const InviteAdminModal = ({
  isModalOpen,
  closeModal,
  onInvite
}: InviteSuperAdminModalProps) => {
  const handleInviteUser = () => {
    onInvite();
    closeModal();
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Invite Admin
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          <p>
            You are about to invite this individual to become an Admin. Admins have
            limited control over the system, including the ability to manage all
            existing accounts, invite new people, and remove or edit people.
          </p>
          <br />
          <p>
            By confirming this action, you will grant the individual these privileges.
            Please note that even after the invitation, you will have the option
            to temporarily disable their account or permanently revoke their
            access and delete their account later if necessary.
          </p>
          <br />
          <p>Do you want to proceed with inviting this individual to be a Admin?</p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button onClick={handleInviteUser} className="w-full">
            Invite individual
          </Button>
          <Button variant="faded" onClick={closeModal} className="w-full">
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default InviteAdminModal;
