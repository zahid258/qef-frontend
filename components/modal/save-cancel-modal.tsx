import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type ModalAction = {
  label: string;
  onClick: () => void;
  className?: string;
};

type SaveCancelModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  title: string;
  description: string;
  actions: ModalAction[];
};

const SaveCancelModal = ({
  isModalOpen,
  closeModal,
  title,
  description,
  actions
}: SaveCancelModalProps) => {
  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            {title} Changes to Users List?
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          <p>{description}</p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          {actions.map((action, index) => (
            <Button
              key={index}
              onClick={action.onClick}
              className={`w-full ${action.className || ''}`}
            >
              {action.label}
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SaveCancelModal;
