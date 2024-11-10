import { useEffect, useState } from 'react';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

interface PrintUserBadgeModalProps {
  isModalOpen: boolean;
  onClose: () => void;
  onPrint: () => void;
  user: {
    registrationNo: string;
    name: string;
    printCount: number;
    roleCategory: string;
    subRoleCategory: string;
    supervisor: string;
    accessZones: string[];
    badgeId: string;
    profileImageUrl: string;
  };
}

const PrintBadgeModal: React.FC<PrintUserBadgeModalProps> = ({
  isModalOpen,
  onClose,
  onPrint,
  user
}) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <Dialog open={isModalOpen} onOpenChange={onClose}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-xl font-medium text-black">
            Print User Badge
          </DialogTitle>
        </DialogHeader>
        <div className="flex flex-col space-x-0 lg:flex-row lg:space-x-4">
          {/* Left Section */}
          <div className="flex flex-col space-y-4 rounded-lg">
            <div className="space-y-2 rounded-lg bg-gray-200 p-4">
              <h3 className="text-xs text-gray-500">USER DETAILS</h3>
              <div>
                <p>Registration No.: {user.registrationNo}</p>
                <p>Name: {user.name}</p>
                <p>Print Count: {user.printCount}</p>
              </div>
            </div>

            <div className="space-y-2 rounded-lg bg-gray-200 p-4">
              <h3 className="text-xs text-gray-500">ROLE CATEGORY</h3>
              <div>
                <p>Role Category: {user.roleCategory}</p>
                <p>Sub-Role Category: {user.subRoleCategory}</p>
                <p>Supervisor: {user.supervisor}</p>
              </div>
            </div>

            <div className="space-y-2 rounded-lg bg-gray-200 p-4">
              <h3 className="text-xs text-gray-500">ASSIGNED ACCESS ZONES</h3>
              <div className="flex flex-wrap gap-2">
                {user.accessZones.map((zone, index) => (
                  <span
                    key={index}
                    className="rounded-full bg-green-200 px-4 py-1 text-gray-700"
                  >
                    {zone}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex flex-col items-center rounded-lg bg-gray-900 p-4 text-white">
            <div className="mb-4 flex space-x-2">
              <span className="rounded bg-gray-500 px-2 py-1">SER</span>
              <span className="rounded bg-green-500 px-2 py-1">CR</span>
              <span className="rounded bg-teal-500 px-2 py-1">IT</span>
            </div>
            <img
              src={user.profileImageUrl}
              alt="Profile"
              className="mb-4 h-24 w-24 rounded-full"
            />
            <div className="text-center">
              <p className="text-lg font-bold">{user.name}</p>
              <p className="text-sm">{user.subRoleCategory}</p>
              <p className="text-xs">{user.roleCategory}</p>
              <p className="text-xs">{user.supervisor}</p>
              <p className="mt-2 text-xs">ID: {user.registrationNo}</p>
              <p className="text-xs">Badge #{user.badgeId}</p>
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-end space-x-2 pt-6">
          <Button onClick={onClose} className="bg-gray-300 text-black">
            Close
          </Button>
          <Button
            variant="default"
            className="bg-maroon text-white"
            onClick={onPrint}
          >
            Print Badge
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PrintBadgeModal;
