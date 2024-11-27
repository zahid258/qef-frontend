import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type DiscardChangesModalProps = {
  isModalOpen: boolean;
  supervisor?: boolean;
  tournament?: boolean;
  handleDiscard?: any;
  closeModal: () => void;
  entityName?: string;

};

const DiscardChangesModal = ({
  handleDiscard,
  isModalOpen,
  closeModal,
  entityName,
  tournament,
  supervisor
}: DiscardChangesModalProps) => {
  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          {
            tournament ? (
              <DialogTitle className="text-2xl font-medium text-black">
                Discard Tournament
              </DialogTitle>
            ) : (

              <DialogTitle className="text-2xl font-medium text-black">
                Discard Changes to {entityName}
              </DialogTitle>
            )
          }
        </DialogHeader>
        <div className="text-sm text-gray-700">
          {supervisor ? (
            <p>
              This action cannot be undone. Are you sure you want to discard
              changes made to this list?
            </p>
          ) : tournament ? (
            <p>
              This action cannot be undone. Are you sure you want to discard this tournament?
            </p>

          ) : (
            <p>
              This action cannot be undone. Are you sure you want to discard
              changes made to this {entityName?.toLowerCase()}?
            </p>
          )}
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button
            onClick={() => {
              handleDiscard();
              closeModal();
            }}
            className={`w-full  ${supervisor && ''
              }`}
          >
            Discard changes
          </Button>
          <Button
            variant="faded"
            onClick={() => closeModal()}
            className="w-full"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DiscardChangesModal;
