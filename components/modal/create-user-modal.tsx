import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type CreateUserModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
};

const CreateUserModal = ({ isModalOpen, closeModal }: CreateUserModalProps) => {
  const [step, setStep] = useState(1);
  const router = useRouter();

  const handleNextStep = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handlePreviousStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const navigateToImport = () => {
    router.push('/dashboard/users/import');
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Create New User
          </DialogTitle>
        </DialogHeader>
        <div className="mb-4 text-sm text-gray-700">
          Porem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
          vulputate libero et velit interdum, ac aliquet odio mattis.
        </div>
        <div className="mb-6 flex justify-center space-x-4">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex items-center space-x-2">
              <div
                className={`flex h-6 w-6 items-center justify-center rounded-full text-white ${
                  step === item ? 'bg-maroon' : 'bg-gray-300'
                }`}
              >
                {item}
              </div>
              {item < 3 && <span className="h-0.5 w-8 bg-gray-300" />}
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Link href={'/create-user'} passHref>
            <Button
              onClick={handleNextStep}
              className="w-full bg-gray-200 text-gray-800 hover:bg-gray-300"
            >
              <div className="flex items-center justify-center space-x-2">
                <span>➕</span>
                <span>Manually create a new user</span>
              </div>
            </Button>
          </Link>
          <Button
            onClick={navigateToImport}
            className="w-full bg-gray-200 text-gray-800 hover:bg-gray-300"
          >
            <div className="flex items-center justify-center space-x-2">
              <span>⬇️</span>
              <span>Import users</span>
            </div>
          </Button>
          <Button
            onClick={closeModal}
            className="w-full bg-maroon text-white hover:bg-red-900"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateUserModal;
