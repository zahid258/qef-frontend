'use client';
import { IUserResponse } from '@/interface/users/mutliUsers';
import { X } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';
import BadgePreview, { badgeDimensions } from './badge-preview';
import { Button } from './ui/button';
import { useIncrementPrintCount } from '@/react-query/hooks/users/useIncrementPrintCount';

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

  const { mutate: incrementPrint, isPending } = useIncrementPrintCount({
    token: 'token'
  });

  //handle print badge for single user
  const handlePrintSingle = () => {
    if (user) {
      const badgeContent = `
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

      const printWindow = window.open('', '', 'width=800,height=600');
      if (printWindow) {
        printWindow.document.write('<html><head><title>Print Badge</title>');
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
              page-break-after: always;
              background-image: url(${previewImage});
              background-size: cover;
              background-position: center;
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
        printWindow.document.write(badgeContent);
        printWindow.document.write('</body></html>');
        printWindow.document.close();

        // Print the document and increment the print count after printing
        printWindow.onload = () => {
          printWindow.print();
          printWindow.close();

          // Increment the print count for the user
          incrementPrint({
            userId: Number(user.id),
            subRoleCategoryId: Number(user.subRoleCategoryId)
          });
        };
      }
    }
  };

  // Function to handle direct printing of badges
  // const handlePrint = () => {
  //   const printUserBadges = (index: number): string => {
  //     const user = users[index];
  //     if (user) {
  //       return `
  //       <div class="badge">
  //         <div class="zone">
  //           ${user?.accessZones
  //             ?.map(
  //               (zone: any) => `
  //             <button style="background-color: ${zone.access_zone_color}">
  //               ${zone.name}
  //             </button>
  //           `
  //             )
  //             .join('')}
  //         </div>
  //         <img src="https://via.placeholder.com/150" alt="Profile" />
  //         <div class="info">
  //           <h3>${user.name}</h3>
  //           <p>${user.designation}</p>
  //           <p>${user.supervisor}</p>
  //           <p>${user.roleCategory}</p>
  //           <p>${user.subRoleCategory}</p>
  //           <p>${user.affiliation}</p>
  //         </div>
  //       </div>
  //     `;
  //     }
  //     return '';
  //   };

  //   // Collect all badge contents for printing
  //   const allBadges = users
  //     .map((_, index) => printUserBadges(index))
  //     .join('<div class="page-break"></div>');

  //   // Open a new window to print all badges at once
  //   const printWindow = window.open('', '', 'width=800,height=600');
  //   if (printWindow) {
  //     printWindow.document.write('<html><head><title>Print Badges</title>');
  //     printWindow.document.write(`
  //     <style>
  //       body {
  //         font-family: Arial, sans-serif;
  //         padding: 20px;
  //       }
  //       .badge {
  //         display: flex;
  //         flex-direction: column;
  //         align-items: center;
  //         justify-content: center;
  //         background-color: #333;
  //         color: white;
  //         width: 250px;
  //         padding: 20px;
  //         border-radius: 10px;
  //         text-align: center;
  //         margin: 0 auto;
  //         page-break-after: always; /* Ensure each badge prints on a new page */
  //       }
  //       .badge img {
  //         width: 100px;
  //         height: 100px;
  //       }
  //       .badge .info {
  //         margin-top: 10px;
  //         font-size: 12px;
  //       }
  //       .badge .zone {
  //         margin-top: 10px;
  //         margin-bottom: 10px;
  //         display: flex;
  //         gap: 5px;
  //       }
  //       .badge .zone button {
  //         background-color: #4CAF50;
  //         border: none;
  //         padding: 5px;
  //         border-radius: 5px;
  //         color: white;
  //         font-size: 12px;
  //       }
  //     </style>
  //   `);
  //     printWindow.document.write('</head><body>');
  //     printWindow.document.write(allBadges); // Write all badges with page breaks
  //     printWindow.document.write('</body></html>');
  //     printWindow.document.close();

  //     // Print the entire document with each badge on a new page
  //     printWindow.onload = () => {
  //       printWindow.print();
  //       printWindow.close();
  //     };
  //   }
  // };
  //end function to print badges on different pages in same file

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
          page-break-after: always;
          background-image: url(${previewImage});
          background-size: cover;
          background-position: center;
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

        // Increment the print count for each user
        users.forEach((user) => {
          if (user) {
            incrementPrint({
              userId: Number(user.userId),
              subRoleCategoryId: Number(user.subRoleCategoryId)
            });
          }
        });
      };
    }
  };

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
            previewImage={previewImage || ''}
            isEditing={false}
            selectedSize="A4"
            badgeDimensions={badgeDimensions}
            user={user}
            hide={true}
          />
        )}
      </div>
      <div className="mt-7 flex w-full justify-end space-x-3">
        {singleBadge ? (
          <>
            <Button
              onClick={onClose}
              className="bg-gray-300 text-black hover:bg-gray-100"
            >
              Cancel
            </Button>
            <Button className="bg-maroon" onClick={handlePrintSingle}>
              Print Badge
            </Button>
          </>
        ) : (
          <>
            <Link href="/dashboard/users">
              <Button className="bg-gray-300 text-black hover:bg-gray-100">
                Cancel
              </Button>
            </Link>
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
