'use client';
import { IUserResponse } from '@/interface/users/mutliUsers';
import { X } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';
import BadgePreview, { badgeDimensions } from './badge-preview';
import { Button } from './ui/button';

interface BadgeContainerProps {
  onClose: () => void;
  users: IUserResponse[];
  user?: IUserResponse;
  previewImage?: string;
  singleBadge: boolean;
}

const BadgeContainer: React.FC<BadgeContainerProps> = ({
  onClose,
  users,
  user,
  previewImage,
  singleBadge
}) => {
  const badgeRef = useRef<HTMLDivElement>(null);

  // Function to handle direct printing of badges
  const handlePrint = () => {
    const printUserBadges = (index: number): string => {
      const user = users[index];
      if (user) {
        return `
        <div class="badge">
          <div class="zone">
            ${user?.accessZones
              ?.map(
                (zone: any) => `
              <button style="background-color: ${zone.access_zone_color}">
                ${zone.name}
              </button>
            `
              )
              .join('')}
          </div>
          <img src="https://via.placeholder.com/150" alt="Profile" />
          <div class="info">
            <h3>${user.name}</h3>
            <p>${user.designation}</p>
            <p>${user.supervisor}</p>
            <p>${user.roleCategory}</p>
            <p>${user.subRoleCategory}</p>
            <p>${user.affiliation}</p>
          </div>
        </div>
      `;
      }
      return '';
    };

    // Collect all badge contents for printing
    const allBadges = users
      .map((_, index) => printUserBadges(index))
      .join('<div class="page-break"></div>');

    // Open a new window to print all badges at once
    const printWindow = window.open('', '', 'width=800,height=600');
    if (printWindow) {
      printWindow.document.write('<html><head><title>Print Badges</title>');
      printWindow.document.write(`
      <style>
        body {
          font-family: Arial, sans-serif;
          padding: 20px;
        }
        .badge {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background-color: #333;
          color: white;
          width: 250px;
          padding: 20px;
          border-radius: 10px;
          text-align: center;
          margin: 0 auto;
          page-break-after: always; /* Ensure each badge prints on a new page */
        }
        .badge img {
          width: 100px;
          height: 100px;
        }
        .badge .info {
          margin-top: 10px;
          font-size: 12px;
        }
        .badge .zone {
          margin-top: 10px;
          margin-bottom: 10px;
          display: flex;
          gap: 5px;
        }
        .badge .zone button {
          background-color: #4CAF50;
          border: none;
          padding: 5px;
          border-radius: 5px;
          color: white;
          font-size: 12px;
        }
      </style>
    `);
      printWindow.document.write('</head><body>');
      printWindow.document.write(allBadges); // Write all badges with page breaks
      printWindow.document.write('</body></html>');
      printWindow.document.close();

      // Print the entire document with each badge on a new page
      printWindow.onload = () => {
        printWindow.print();
        printWindow.close();
      };
    }
  };
  //end function to print badges on different pages in same file

  // const handlePrint = () => {
  //   const printUserBadges = (index: number): Promise<void> => {
  //     return new Promise((resolve) => {
  //       const user = users[index]; // Get user data here
  //       if (user) {
  //         const printContents = `
  //         <div class="badge">
  //          <div class="zone">
  //             ${user?.accessZones
  //               ?.map(
  //                 (zone: any) => `
  //               <button style="background-color: ${zone.access_zone_color}">
  //                 ${zone.name}
  //               </button>
  //             `
  //               )
  //               .join('')}
  //           </div>
  //           <img src="https://via.placeholder.com/150" alt="Profile" />
  //           <div class="info">
  //             <h3>${user.name}</h3>
  //             <p>${user.designation}</p>
  //             <p>${user.supervisor}</p>
  //             <p>${user.roleCategory}</p>
  //             <p>${user.subRoleCategory}</p>
  //             <p>${user.affiliation}</p>
  //           </div>
  //         </div>
  //       `;

  //         // Open a new window or iframe to print the badge
  //         const printWindow = window.open('', '', 'width=600,height=400');
  //         printWindow?.document.write('<html><head><title>Print Badge</title>');
  //         printWindow?.document.write(`
  //         <style>
  //           body {
  //             font-family: Arial, sans-serif;
  //             padding: 20px;
  //           }
  //           .badge {
  //             display: flex;
  //             flex-direction: column;
  //             align-items: center;
  //             justify-content: center;
  //             background-color: #333;
  //             color: white;
  //             width: 250px;
  //             padding: 20px;
  //             border-radius: 10px;
  //             text-align: center;
  //           }
  //           .badge img {
  //             width: 100px;
  //             height: 100px;
  //           }
  //           .badge .info {
  //             margin-top: 10px;
  //             font-size: 12px;
  //           }
  //           .badge .zone {
  //             margin-top: 10px;
  //             margin-bottom: 10px;
  //             display: flex;
  //             gap: 5px;
  //           }
  //           .badge .zone button {
  //             background-color: #4CAF50;
  //             border: none;
  //             padding: 5px;
  //             border-radius: 5px;
  //             color: white;
  //             font-size: 12px;
  //           }
  //         </style>
  //       `);
  //         printWindow?.document.write('</head><body>');
  //         printWindow?.document.write(printContents); // Write the badge content
  //         printWindow?.document.write('</body></html>');
  //         printWindow?.document.close(); // Necessary for the document to finish loading

  //         // Wait for the content to load before triggering print
  //         printWindow?.setTimeout(() => {
  //           printWindow?.print(); // Trigger print dialog
  //           printWindow?.close(); // Close the print window after printing
  //           resolve(); // Resolve the promise once printing is done
  //         }, 500); // Timeout to ensure content is loaded before printing
  //       } else {
  //         resolve(); // Resolve if there's no content to print for this user
  //       }
  //     });
  //   };

  //   // Use a loop with async/await to ensure each badge is printed one by one
  //   const printBadgesSequentially = async () => {
  //     for (let i = 0; i < users.length; i++) {
  //       await printUserBadges(i); // Wait for each badge to be printed before moving to the next
  //     }
  //   };

  //   printBadgesSequentially();
  // };

  return (
    <div
      className={`${
        singleBadge ? 'w-[60%] max-w-[60%]' : 'w-[40%] max-w-[40%]'
      }`}
    >
      {singleBadge ? (
        <></>
      ) : (
        <div className="mb-5 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-900">Badge Preview</h1>
          <X className="cursor-pointer text-black" onClick={onClose} />
        </div>
      )}
      <div className="h-[85vh]">
        {user && (
          <BadgePreview
            ref={badgeRef}
            previewImage={user.badge.logo}
            isEditing={false}
            selectedSize="A4"
            badgeDimensions={badgeDimensions}
            user={user}
            hide={true}
          />
        )}
        {user && (
          <BadgePreview
            ref={badgeRef}
            previewImage={user.badge.logo}
            isEditing={false}
            selectedSize="A4"
            badgeDimensions={badgeDimensions}
            user={user}
            hide={true}
          />
        )}
      </div>
      <div className="mt-7 flex w-full justify-end space-x-3">
        <Link href="/dashboard/users">
          <Button className="bg-gray-300 text-black hover:bg-gray-100">
            Cancel
          </Button>
        </Link>
        {singleBadge ? (
          <Button className="bg-maroon" onClick={handlePrint}>
            Print Badge
          </Button>
        ) : (
          <>
            <Link href="/dashboard/users">
              <Button className="bg-maroon">Add More</Button>
            </Link>
            <Button className="bg-maroon" onClick={handlePrint}>
              Print Badges
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

export default BadgeContainer;
