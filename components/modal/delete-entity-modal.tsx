import ButtonLoader from '../loaders/ButtonLoader';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type DeleteEntityModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  entityName: string;
  onConfirmDelete: () => void;
  isLoading?: boolean;
};

const DeleteEntityModal = ({
  isModalOpen,
  closeModal,
  entityName,
  onConfirmDelete,
  isLoading = false
}: DeleteEntityModalProps) => {
  const handleDelete = () => {
    onConfirmDelete();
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
            all people&apos; access. Are you sure you want to delete this{' '}
            {entityName}?
          </p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button
            onClick={handleDelete}
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? <ButtonLoader /> : `Permanently delete ${entityName}`}
          </Button>
          <Button variant="faded" onClick={closeModal} className="w-full">
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteEntityModal;
