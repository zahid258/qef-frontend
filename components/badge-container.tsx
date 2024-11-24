/* eslint-disable max-lines */
'use client';
import { X } from 'lucide-react';
import Link from 'next/link';
import React, { useRef } from 'react';
import { useSession } from 'next-auth/react';
import { useIncrementPrintCount } from '@/react-query/hooks/users/useIncrementPrintCount';
import { IUserResponse } from '@/interface/users/mutliUsers';
import { CustomUser } from '@/auth.config';
import BadgePreview, { badgeDimensions, BadgeSize } from './badge-preview';
import { Button } from './ui/button';
import { useRouter } from 'next/navigation';

interface BadgeContainerProps {
  onClose: () => void;
  users: IUserResponse[];
  user?: IUserResponse;
  previewImage?: string;
  singleBadge: boolean;
  selectedSize?: string;
}

const BadgeContainer: React.FC<BadgeContainerProps> = ({
  onClose,
  users,
  user,
  previewImage,
  singleBadge,
  selectedSize
}) => {
  const badgeRef = useRef<HTMLDivElement>(null);

  const { data: session } = useSession();
  const person = session?.user as CustomUser;
  const token = person?.token;
  const role = person?.role;

  const { mutate: incrementPrint } = useIncrementPrintCount({
    token
  });

  const router = useRouter();

  const profileRoute =
    role === 'Super Admin'
      ? '/dashboard/users'
      : role === 'Supervisor'
      ? '/supervisor'
      : role === 'Admin'
      ? '/dashboard/users'
      : null;

  //TODO: remove comments

  // const handlePrintSingle = useReactToPrint({
  //   contentRef: badgeRef,
  //   documentTitle: `${user?.first_name}_${user?.last_name}_Badge`,
  //   onAfterPrint: () => {
  //     console.log('Printed successfully!');

  //     // Increment the print count after printing
  //     incrementPrint({
  //       userId: Number(user?.userId),
  //       subRoleCategoryId: Number(user?.subRoleCategoryId)
  //     });
  //   }
  // });

  //handle print badge for single user
  const handlePrintSingle = () => {
    if (user) {
      const scale =
        selectedSize === 'A4'
          ? 1
          : selectedSize === 'A5'
          ? 0.85
          : selectedSize === 'A6'
          ? 0.7
          : selectedSize === 'A7'
          ? 0.5
          : 1;
      const dimensions = badgeDimensions[(selectedSize as BadgeSize) || 'A4'];

      const badgeContent = `
        <div class="badge-container" style="background-image: url(${previewImage}); background-size: cover; background-position: center; display: flex; margin: auto; width: ${
          dimensions.widthPercentage
        }%; height: ${
          dimensions.heightPercentage
        }%;  transform-origin: top left;">
          <div style="display: flex; width: 50%; height: 100%; justify-content: start; align-items: flex-start; transform: scale(${scale}); ">
            <div class="badge-background" style="border-radius: 10px; width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: center;">

              <!-- Overlay Access Zones and Badge Information -->
              <div class="overlay" style="display: flex; flex-direction: column; gap: 10px; width: 80%">
                
                <!-- Access Zones and Profile Image Section -->
                <div class="access-profile-container" style="display: flex; align-items: flex-start; justify-content: space-between;">
                  
                  <!-- Access Zones -->
                  <div class="zone-container" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 5px; width: 100%;">
                    ${user?.accessZones
                      ?.slice(0, 8)
                      .map(
                        (zone) => `
                      <div class="zone" style="color: ${
                        zone.access_zone_color
                      }; font-size: ${
                        selectedSize === 'A7' ? '0.6rem' : '0.75rem'
                      }; padding: ${
                        selectedSize === 'A7' ? '4px' : '8px'
                      }; background-color: #6b7280; border-radius: 5px; display: flex; align-items: center; justify-content: center;">
                        ${zone.name}
                      </div>
                    `
                      )
                      .join('')}
                  </div>

                  <!-- Profile Image and Badge Information -->
                  <div class="profile-info" style="display: flex; flex-direction: column; align-items: center; text-align: left;">
                    <div class="profile-image" style="padding-left: 10px; width: 160px; height: 160px; background-color: #6b7280; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; color: black;">
                      <span>Uploaded Image</span>
                    </div>
                    <div class="profile-details" style="display: flex; font-size: 0.75rem; color: #808080;">
                      <p>ID: 000000000</p>
                      <p style=" margin-left: 5px;">Badge #000</p>
                    </div>
                  </div>
                </div>

                <!-- User Details Section -->
                <div class="user-details" style="display: flex; flex-direction: column; gap: 10px; margin-top: 10px; width: 100%;">
                  ${[
                    { label: 'FULL NAME', value: user.name },
                    { label: 'AFFILIATION', value: user.affiliation },
                    { label: 'DESIGNATION', value: user.designation },
                    { label: 'Role Category', value: user.roleCategory },
                    { label: 'Sub-Role Category', value: user.subRoleCategory }
                  ]
                    .map((field) =>
                      field.value
                        ? `<div class="detail-item" style="padding: ${
                            selectedSize === 'A7' ? '4px' : '8px'
                          }; font-size: ${
                            selectedSize === 'A7' ? '0.8rem' : '1rem'
                          }; background-color: #6b7280; border-radius: 5px; text-align: center; color: black; width: 100%;">
                              ${field.value}
                            </div>`
                        : ''
                    )
                    .join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      const printWindow = window.open('', '', 'width=800,height=600');

      if (printWindow) {
        printWindow.document.write(
          '<html><head><title>Print Badge</title><link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">'
        );
        printWindow.document.write(`
          <style>
            @page {
              margin: 0;
              size: landscape;
            }
            body {
              font-family: 'Poppins', Arial, sans-serif;
              margin: 0;
              display: flex;
              justify-content: center;
              align-items: center;
              height: 100vh;
              background-color: #f0f0f0;
            }
            .badge-container {
              display: flex;
              width: 50%;
              justify-content: start;
              align-items: flex-start;
              transform-origin: top left;
            }
            .badge-background {
              display: flex;
              justify-content: center;
              align-items: center;
              background-size: cover;
              background-position: center;
              border-radius: 10px;
            }
            .overlay {
              display: flex;
              flex-direction: column;
              gap: 10px;
            }
            .zone-container {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 5px;
              width: 160px;
            }
            .zone {
              background-color: #4caf50;
              padding: 5px;
              border-radius: 5px;
              display: flex;
              align-items: center;
              justify-content: center;
            }
            .profile-info {
              display: flex;
              flex-direction: column;
              align-items: center;
              text-align: left;
            }
            .profile-image {
              width: 160px;
              height: 160px;
              border-radius: 10%;
              background-color: #e0e0e0;
              display: flex;
              align-items: center;
              justify-content: center;
            }
            .profile-details {
              font-size: 0.75rem;
              color: #808080;
              margin-top: 5px;
            }
            .user-details {
              display: flex;
              flex-direction: column;
              gap: 10px;
              width: 100%;
              margin-right: 10px;
            }
            .detail-item {
              background-color: rgba(0, 0, 0, 0.4);
              padding: 5px;
              border-radius: 5px;
              color: white;
              text-align: center;
              width: 100%;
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
            userId: Number(user.id) || Number(user.userId),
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
        const scale =
          selectedSize === 'A4'
            ? 1
            : selectedSize === 'A5'
            ? 0.85
            : selectedSize === 'A6'
            ? 0.7
            : selectedSize === 'A7'
            ? 0.5
            : 1;

        const dimensions = badgeDimensions[(selectedSize as BadgeSize) || 'A4'];

        return `
          <div class="badge-container" style="background-image: url(${previewImage}); background-size: cover; background-position: center; display: flex; margin: auto; width: ${
            dimensions.widthPercentage
          }%; height: ${
            dimensions.heightPercentage
          }%; transform-origin: top left; page-break-after: always;">
            <div style="display: flex; width: 50%; height: 100%; justify-content: start; align-items: flex-start; transform: scale(${scale});">
              <div class="badge-background" style="border-radius: 10px; width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: center;">
                
                <div class="overlay" style="display: flex; flex-direction: column; gap: 10px; width: 80%">
                  
                  <div class="access-profile-container" style="display: flex; align-items: flex-start; justify-content: space-between;">
                    
                    <div class="zone-container" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 5px; width: 100%;">
                      ${user?.accessZones
                        ?.slice(0, 8)
                        .map(
                          (zone) => `
                          <div class="zone" style="color: ${
                            zone.access_zone_color
                          }; font-size: ${
                            selectedSize === 'A7' ? '0.6rem' : '0.75rem'
                          }; padding: ${
                            selectedSize === 'A7' ? '4px' : '8px'
                          }; background-color: #6b7280; border-radius: 5px; display: flex; align-items: center; justify-content: center;">
                            ${zone.name}
                          </div>`
                        )
                        .join('')}
                    </div>

                    <div class="profile-info" style="display: flex; flex-direction: column; align-items: center; text-align: left;">
                      <div class="profile-image" style="padding-left: 10px; width: 160px; height: 160px; background-color: #6b7280; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; color: black;">
                        <span>Uploaded Image</span>
                      </div>
                      <div class="profile-details" style="display: flex; font-size: 0.75rem; color: #808080;">
                        <p>ID: 000000000</p>
                        <p style="margin-left: 5px;">Badge #000</p>
                      </div>
                    </div>
                  </div>
    
                  <div class="user-details" style="display: flex; flex-direction: column; gap: 10px; margin-top: 10px; width: 100%;">
                    ${[
                      { label: 'FULL NAME', value: user.name },
                      { label: 'AFFILIATION', value: user.affiliation },
                      { label: 'DESIGNATION', value: user.designation },
                      { label: 'Role Category', value: user.roleCategory },
                      {
                        label: 'Sub-Role Category',
                        value: user.subRoleCategory
                      }
                    ]
                      .map((field) =>
                        field.value
                          ? `<div class="detail-item" style="padding: ${
                              selectedSize === 'A7' ? '4px' : '8px'
                            }; font-size: ${
                              selectedSize === 'A7' ? '0.8rem' : '1rem'
                            }; background-color: #6b7280; border-radius: 5px; text-align: center; color: black; width: 100%;">
                                ${field.value}
                              </div>`
                          : ''
                      )
                      .join('')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      }
      return '';
    };

    const allBadges = users.map((_, index) => printUserBadges(index)).join('');

    const printWindow = window.open('', '', 'width=800,height=600');

    if (printWindow) {
      printWindow.document.write(
        '<html><head><title>Print Badge</title><link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">'
      );
      printWindow.document.write(`
        <style>
         @page {
              margin: 0;
              size: landscape;
            }
          body {
            font-family: 'Poppins', Arial, sans-serif;
            margin: 0;
            display: flex;
            flex-direction: column;
            align-items: center;
            background-color: #f0f0f0;
          }
          .badge-container {
            display: flex;
            justify-content: start;
            align-items: center;
            transform-origin: top left;
          }
          .badge-background {
            display: flex;
            justify-content: center;
            align-items: center;
            background-size: cover;
            background-position: center;
            border-radius: 10px;
          }
          .overlay {
            display: flex;
            flex-direction: column;
            gap: 10px;
          }
          .zone-container {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 5px;
            width: 160px;
          }
          .zone {
            background-color: #4caf50;
            padding: 5px;
            border-radius: 5px;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .profile-info {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: left;
          }
          .profile-image {
            width: 160px;
            height: 160px;
            border-radius: 10%;
            background-color: #e0e0e0;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .profile-details {
            font-size: 0.75rem;
            color: #808080;
            margin-top: 5px;
          }
          .user-details {
            display: flex;
            flex-direction: column;
            gap: 10px;
            width: 100%;
            margin-right: 10px;
          }
          .detail-item {
            background-color: rgba(0, 0, 0, 0.4);
            padding: 5px;
            border-radius: 5px;
            color: white;
            text-align: center;
            width: 100%;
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
        false
      ) : (
        <div className="mb-5 flex items-center justify-between">
          <h1 className="text-xl font-normal text-gray-900">Badge Preview</h1>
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
            <Button
              className="bg-gray-300 text-black hover:bg-gray-100"
              onClick={() => router.push(profileRoute)}
            >
              Cancel
            </Button>
            <Button
              className="bg-maroon"
              onClick={() => router.push(profileRoute)}
            >
              Add More
            </Button>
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
