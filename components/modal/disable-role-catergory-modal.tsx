import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type DisableRoleCategoryModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  handleSave: () => void;
};

const DisableRoleCategoryModal = ({
  isModalOpen,
  closeModal,
  handleSave
}: DisableRoleCategoryModalProps) => {
  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Disable Role Category
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          <p>
            This will disable the role category. You can always enable it again.
            Are you sure you want to disable this role category?
          </p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button
            onClick={handleSave}
            className="w-full bg-red-600 text-white hover:bg-red-900"
          >
            Save Changes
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

export default DisableRoleCategoryModal;
