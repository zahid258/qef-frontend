import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type SaveChangesModalProps = {
  isModalOpen: boolean;
  supervisor?: boolean;
  closeModal: () => void;
  handleSave: () => void;
  entityName: string;
};

const SaveChangesModal = ({
  isModalOpen,
  closeModal,
  handleSave,
  entityName,
  supervisor
}: SaveChangesModalProps) => {
  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Save Changes to {entityName}
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          {supervisor ? (
            <p>
              You have updated this list with new users. Are you sure you want
              to save these changes?
            </p>
          ) : (
            <p>
              You have updated this {entityName.toLowerCase()} with new
              information. Are you sure you want to save these changes?
            </p>
          )}
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button
            onClick={handleSave}
            className={`bg-red-600 hover:bg-red-900 w-full text-white ${
              supervisor && 'bg-maroon hover:!bg-darkmaroon '
            }`}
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

export default SaveChangesModal;
