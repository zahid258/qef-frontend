import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type SaveRoleCategoryModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  handleSave: () => void;
};

const SaveRoleCategoryModal = ({
  isModalOpen,
  closeModal,
  handleSave
}: SaveRoleCategoryModalProps) => {
  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Save Role Category Changes
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          <p>
            You have updated this role category with new information. Are you
            sure you want to save these changes?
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

export default SaveRoleCategoryModal;
