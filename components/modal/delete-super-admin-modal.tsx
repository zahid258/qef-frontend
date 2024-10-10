import toast from 'react-hot-toast';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type VerifyIdentityModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
};

const DeleteSuperAdminModal = ({
  isModalOpen,
  closeModal
}: VerifyIdentityModalProps) => {
  const handleDelete = () => {
    toast.success('The Super Admin is successfully deleted');
    closeModal();
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Delete Super Admin
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          <p>
            Cursus mauris viverra sit lectus sed ullamcorper. Consectetur diam
            consequat tellus integer egestas cursus sapien integer.
          </p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button
            onClick={handleDelete}
            className="w-full bg-red-600 text-white hover:bg-red-900"
          >
            Permanently delete Super Admin
          </Button>
          <Button
            onClick={closeModal}
            className="w-full bg-gray-200 text-gray-800 hover:bg-gray-300"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteSuperAdminModal;
