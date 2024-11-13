'use client';
import { infoToast } from '@/constants/toast-config';
import { X } from 'lucide-react';
import Link from 'next/link';
import BadgePreviewConstant from './badge-preview-constant';
import { Button } from './ui/button';
import { IUserResponse } from '@/interface/users/mutliUsers';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import { useRef } from 'react';
import { jsPDF } from 'jspdf';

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

  // Function to handle PDF generation and printing
  const handlePrint = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width; // Page width
    const pageHeight = doc.internal.pageSize.height; // Page height

    users.forEach((user, index) => {
      const userCard = printRefs.current[index];
      if (userCard) {
        const printContents = userCard.innerHTML;

        // Use jsPDF to add HTML content to the PDF
        doc.html(printContents, {
          callback: () => {
            // If there are more users, add a new page
            if (index < users.length - 1) {
              doc.addPage();
            } else {
              // When the last user is processed, save the PDF
              doc.save('user-badges.pdf');
            }
          },
          x: 10, // Left margin
          y: 10, // Top margin
          width: pageWidth - 20, // Page width minus left and right margins
          windowWidth: 400, // This can help scale the content to fit
          // Optional: scale content to fit within page dimensions
          autoPaging: true, // Automatically manage page breaks if content overflows
          html2canvas: {
            scale: 0.5 // Scale the content to fit within the page size (adjust as necessary)
          }
        });
      }
    });
  };

  return (
    <div className="w-1/3">
      {' '}
      {/* Adjust width as needed */}
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900">Badge Preview</h1>
        {/* Add onClick handler to the X icon */}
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
