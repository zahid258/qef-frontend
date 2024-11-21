import Link from 'next/link';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type CloseSubRoleCategoryModalProps = {
  isModalOpen: boolean;
  closeModal: (value: boolean) => void;
};

const CloseSubRoleCategoryModal = ({
  isModalOpen,
  closeModal
}: CloseSubRoleCategoryModalProps) => {
  return (
    <Dialog open={isModalOpen} onOpenChange={() => closeModal(false)}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-normal text-black">
            Can’t add more Users to Sub- Role Category
          </DialogTitle>
        </DialogHeader>
        <div className="text-base  leading-normal">
          <p className="text-black">
            You have reached maximum number of users allowed to a Sub-Role
            Category. If you need to add and assign a new User, consider
            disabling an already existing user from your list before you add.
          </p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button
            onClick={() => closeModal(false)}
            className="w-full border border-gray-300 bg-white text-black hover:bg-gray-50"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CloseSubRoleCategoryModal;
