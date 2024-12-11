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

  const navigateToImport = () => {
    router.push('/dashboard/users/import');
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Create New Individual
          </DialogTitle>
        </DialogHeader>
        <div className="mb-4 text-sm text-gray-700">
          Follow these steps to create a new individual account. You&apos;ll be guided through selecting individual roles, setting permissions, and entering individual information.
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
          <Link href="/create-user" passHref>
            <Button
              onClick={handleNextStep}
              className="w-full bg-gray-200 text-gray-800 hover:bg-gray-300"
            >
              <div className="flex items-center justify-center space-x-2">
                <span>➕</span>
                <span>Manually create a new individual</span>
              </div>
            </Button>
          </Link>
          <Button variant="faded" onClick={navigateToImport} className="w-full">
            <div className="flex items-center justify-center space-x-2">
              <span>⬇️</span>
              <span>Import People</span>
            </div>
          </Button>
          <Button onClick={closeModal} className="w-full">
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateUserModal;
