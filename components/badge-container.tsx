'use client';
import { infoToast } from '@/constants/toast-config';
import { X } from 'lucide-react';
import Link from 'next/link';
import BadgePreviewConstant from './badge-preview-constant';
import { Button } from './ui/button';
import { IUserResponse } from '@/interface/users/mutliUsers';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import { useRef } from 'react';

interface BadgeContainerProps {
  onClose: () => void;
  users: IUserResponse[];
  user?: IUserResponse;
}

const BadgeContainer: React.FC<BadgeContainerProps> = ({
  onClose,
  users,
  user
}) => {
  const printRefs = useRef<(HTMLDivElement | null)[]>([]);

  console.log('user count>>>>', users.length);

  // Function to handle direct printing of badges
  const handlePrint = () => {
    const printUserBadges = (index: number): Promise<void> => {
      return new Promise((resolve) => {
        const userCard = printRefs.current[index];
        if (userCard) {
          const printContents = userCard.innerHTML;

          // Open a new window or iframe to print the badge
          const printWindow = window.open('', '', 'width=600,height=400');
          printWindow?.document.write(
            '<html><head><title>Print Badge</title></head><body>'
          );
          printWindow?.document.write(printContents); // Write the badge content
          printWindow?.document.write('</body></html>');
          printWindow?.document.close(); // Necessary for the document to finish loading

          // Wait for the content to load before triggering print
          printWindow?.setTimeout(() => {
            printWindow?.print(); // Trigger print dialog
            printWindow?.close(); // Close the print window after printing
            resolve(); // Resolve the promise once printing is done
          }, 500); // Timeout to ensure content is loaded before printing
        } else {
          resolve(); // Resolve if there's no content to print for this user
        }
      });
    };

    // Use a loop with async/await to ensure each badge is printed one by one
    const printBadgesSequentially = async () => {
      for (let i = 0; i < users.length; i++) {
        await printUserBadges(i); // Wait for each badge to be printed before moving to the next
      }
    };

    printBadgesSequentially();
  };

  return (
    <div className="w-1/3">
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900">Badge Preview</h1>
        <X className="cursor-pointer text-black" onClick={onClose} />
      </div>
      {/* Hidden print content container */}
      <div className="hidden">
        {users.map((user, index) => (
          <div
            key={index}
            ref={(el) => (printRefs.current[index] = el)}
            className="page-break"
          >
            <BadgePreviewConstant user={user} />
          </div>
        ))}
      </div>
      {/* Badge preview for the selected user */}
      <div className="h-[85vh]">
        <BadgePreviewConstant user={user} />
      </div>
      <div className="mt-7 flex w-full justify-end space-x-3">
        <Link href="/dashboard/users">
          <Button className="bg-gray-300 text-black hover:bg-gray-100">
            Cancel
          </Button>
        </Link>
        <Link href={'/dashboard/users'}>
          <Button className="bg-maroon">Add More</Button>
        </Link>
        <Button className="bg-maroon" onClick={handlePrint}>
          Print Badges
        </Button>
      </div>
    </div>
  );
};

export default BadgeContainer;
