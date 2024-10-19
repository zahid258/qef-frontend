import toast from 'react-hot-toast';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type DeleteEntityModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  entityName: string;
};

const DeleteEntityModal = ({
  isModalOpen,
  closeModal,
  entityName
}: DeleteEntityModalProps) => {
  const handleDelete = () => {
    toast.success(`The ${entityName} was successfully deleted.`);
    closeModal();
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Delete {entityName}
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          <p>
            This action is permanent and will delete the {entityName}, revoking
            all users&apos; access. Are you sure you want to delete this{' '}
            {entityName}?
          </p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button
            onClick={handleDelete}
            className="w-full bg-red-600 text-white hover:bg-red-900"
          >
            Permanently delete {entityName}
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

export default DeleteEntityModal;
