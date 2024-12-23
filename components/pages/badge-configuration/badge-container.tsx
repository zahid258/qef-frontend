/* eslint-disable max-lines */
'use client';
import { X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React, { useRef } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import { Button } from '@/components/ui/button';
import { IUserResponse } from '@/interface/users/mutliUsers';
import { useIncrementPrintCount } from '@/react-query/hooks/users/useIncrementPrintCount';
import { getTextColor } from '@/utils/access-zone-Text-color';
import BadgePreview, { badgeDimensions } from './badge-preview';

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

  //user with status not approved
  const unapprovedUsers = users.filter((user) => user.status !== 'approved');

  //user with status not approved
  const approvedUsers = users.filter((user) => user.status === 'approved');

  const router = useRouter();

  const profileRoute =
    role === 'Super Admin'
      ? '/dashboard/users'
      : role === 'Supervisor'
      ? '/supervisor'
      : role === 'Admin'
      ? '/dashboard/users'
      : '/';

  //handle print badge for single user
  const handlePrintSingle = () => {
    if (user) {
      if (user?.status !== 'approved') {
        toast.error(
          'Badge cannot be printed. Individual status is not approved.'
        );
        return;
      }
      const scale =
        selectedSize === 'A4'
          ? 1
          : selectedSize === 'A5'
          ? 0.707
          : selectedSize === 'A6'
          ? 0.5
          : selectedSize === 'A7'
          ? 0.354
          : 1;

      const badgeContent = `
        <div style="position: relative; display: flex; height: 100%; width: 100%; margin: 0 auto; flex-direction: column; align-items: center; justify-content: center; color: white; transform-origin: top left; overflow: hidden;">
          <div style="display: flex; flex-direction: column; align-items: flex-start; justify-content: center; background-image: url(${previewImage}); background-color: transparent; background-size: cover; background-position: center center; width: 100%; height: 100%;">
            <div style="position: absolute; left: 0; width: 100%; max-width: 50%; height: 72.5%; align-items: center; display: flex; flex-direction: row;">
              <!-- Overlay Access Zones and Badge Information -->
              <div class="overlay" style="display: flex; flex-direction: column; gap: 10px; width: 100%; transform: scale(${scale});">
                <!-- Access Zones and Profile Image Section -->
                <div class="access-profile-container" style="display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem;">
                  <!-- Access Zones -->
                  ${
                    user?.accessZones?.some((zone) => zone.name === 'Infinity')
                      ? `
                  <div
                    style="
                      display: flex;
                      align-items: center;
                      justify-content: center;
                      background-color: #F5C54B;
                      font-size: ${scale * 5}rem;
                      height: 195px;
                      width: 55%;
                      padding: ${8 * scale}px;
                      color: white;
                      font-weight: bold;
                    "
                  >
                    <img
                      src="/infinity.svg"
                      alt="Infinity"
                      width="${100 * scale}"
                      height="${100 * scale}"
                      style="
                        filter: invert(1) brightness(10);
                        width: ${100 * scale}px;
                        height: ${100 * scale}px;
                      "
                    />
                  </div>
                  `
                      : `
                  <div class="zone-container" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.5rem; width: 55%">
                    ${user?.accessZones
                      ?.slice(0, 10)
                      .map(
                        (zone) => `
                      <div style="
                        position: relative;
                        display: flex;
                        width: 90%;
                        align-items: center;
                        justify-content: center;
                        overflow: hidden;
                        padding: ${0.95 * 10}px ${0.95 * 8}px;
                        font-size: ${0.95 * 0.75}rem;
                        color: ${getTextColor(zone.access_zone_color || '#FFFFFF')};
                        background-color: ${
                          zone.icon ? 'transparent' : zone.access_zone_color || '#FFFFFF'
                        };
                      ">
                        ${
                          zone.icon
                            ? `
                          <div style="
                            position: absolute;
                            inset: 0;
                            background-image: url(${zone.icon});
                            background-size: contain;
                            background-position: contain;
                          "></div>
                          <span style="position: relative; z-index: 10; padding: 0 4px; border-radius: 2px;">
                            <span style="
                              position: absolute;
                              inset: 0;
                              background-color: ${
                                getTextColor(zone.access_zone_color || '#FFFFFF') === '#FFFFFF'
                                  ? 'rgba(0, 0, 0, 0.4)'
                                  : 'rgba(255, 255, 255, 0.4)'
                              };
                            "></span>
                            <span style="position: relative;">
                              ${zone.abbreviation}
                            </span>
                          </span>
                          `
                            : `
                          <div style="
                            position: absolute;
                            inset: 0;
                            background-color: ${zone.access_zone_color}
                          "></div>
                          <span style="position: relative; z-index: 10;">
                            ${zone.abbreviation}
                          </span>
                          `
                        }
                      </div>
                    `
                      )
                      .join('')}
                  </div>
                  `
                  }

                  <!-- Profile Image and Badge Information -->
                  <div class="profile-info" style="display: flex; flex-direction: column; align-items: center; text-align: center; width:35%">
                    ${
                      user.profileImage
                        ? `<img src="${user.profileImage}" alt="Profile" style="
                            width: 153.3px;
                            height: 195px;
                            object-fit: cover;
                          " />`
                        : `<div class="profile-image" style="
                            width: 153.3px;
                            height: 195px;
                            background-color: #6b7280;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            font-size: ${scale * 0.75}rem;
                            color: black;
                          ">
                          <span>Uploaded Image</span>
                      </div>`
                    }
                    <div class="profile-details" style="display: flex; font-size: ${
                      scale * 0.75
                    }rem; color: #808080; margin-top: ${10 * scale}px;">
                      ${user.regNumber}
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
                          }; text-align: center; color: #881439; width: 99%;">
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
              gap: 0.5rem;
              width: 100%;
            }
            .zone {
              position: relative;
              display: flex;
              width: 100%;
              align-items: center;
              justify-content: center;
              overflow: hidden;
              border-radius: 0.375rem;
              padding: 8px;
              font-size: 0.75rem;
              color: #000;
              background-color: #fff;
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
              padding: 5px;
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
      onClose();
    }
  };

  const handlePrint = () => {
    if (!approvedUsers.length) {
      toast.error(
        'Badges cannot be printed. Not a single user status is approved.'
      );
      return;
    }

    if (unapprovedUsers.length > 0) {
      toast.error(
        `Skipped printing badges for ${unapprovedUsers.length} user(s) as their status is not approved.`
      );
    }

    const printUserBadges = (index: number): string => {
      const user = approvedUsers[index];

      if (user) {
        const scale =
          selectedSize === 'A4'
            ? 1
            : selectedSize === 'A5'
            ? 0.707
            : selectedSize === 'A6'
            ? 0.5
            : selectedSize === 'A7'
            ? 0.354
            : 1;

        return `
     <div style="position: relative; display: flex; height: 100%; width: 100%; margin: 0 auto; flex-direction: column; align-items: center; justify-content: center; color: white; transform-origin: top left; overflow: hidden;">
          <div style="display: flex; flex-direction: column; align-items: flex-start; justify-content: center; background-image: url(${previewImage}); background-color: transparent; background-size: cover; background-position: center center; width: 100%; height: 100%;">
            <div style="position: absolute; left: 0; width: 100%; max-width: 50%; height: 72.5%; align-items: center; display: flex; flex-direction: row;">
              <!-- Overlay Access Zones and Badge Information -->
              <div class="overlay" style="display: flex; flex-direction: column; gap: 10px; width: 100%; transform: scale(${scale});">
                <!-- Access Zones and Profile Image Section -->
                <div class="access-profile-container" style="display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem;">
                  <!-- Access Zones -->
                  ${
                    user?.accessZones?.some((zone) => zone.name === 'Infinity')
                      ? `
                  <div
                    style="
                      display: flex;
                      align-items: center;
                      justify-content: center;
                      background-color: #F5C54B;
                      font-size: ${scale * 5}rem;
                      height: 195px;
                      width: 55%;
                      padding: ${8 * scale}px;
                      color: white;
                      font-weight: bold;
                    "
                  >
                    <img
                      src="/infinity.svg"
                      alt="Infinity"
                      width="${100 * scale}"
                      height="${100 * scale}"
                      style="
                        filter: invert(1) brightness(10);
                        width: ${100 * scale}px;
                        height: ${100 * scale}px;
                      "
                    />
                  </div>
                  `
                      : `
                  <div class="zone-container" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.5rem; width: 55%">
                    ${user?.accessZones
                      ?.slice(0, 10)
                      .map(
                        (zone) => `
                      <div style="
                        position: relative;
                        display: flex;
                        width: 90%;
                        align-items: center;
                        justify-content: center;
                        overflow: hidden;
                        padding: ${0.95 * 10}px ${0.95 * 8}px;
                        font-size: ${0.95 * 0.75}rem;
                        color: ${getTextColor(zone.access_zone_color || '#FFFFFF')};
                        background-color: ${
                          zone.icon ? 'transparent' : zone.access_zone_color || '#FFFFFF'
                        };
                      ">
                        ${
                          zone.icon
                            ? `
                          <div style="
                            position: absolute;
                            inset: 0;
                            background-image: url(${zone.icon});
                            background-size: contain;
                            background-position: contain;
                          "></div>
                          <span style="position: relative; z-index: 10; padding: 0 4px; border-radius: 2px;">
                            <span style="
                              position: absolute;
                              inset: 0;
                              background-color: ${
                                getTextColor(zone.access_zone_color || '#FFFFFF') === '#FFFFFF'
                                  ? 'rgba(0, 0, 0, 0.4)'
                                  : 'rgba(255, 255, 255, 0.4)'
                              };
                            "></span>
                            <span style="position: relative;">
                              ${zone.abbreviation}
                            </span>
                          </span>
                          `
                            : `
                          <div style="
                            position: absolute;
                            inset: 0;
                            background-color: ${zone.access_zone_color}
                          "></div>
                          <span style="position: relative; z-index: 10;">
                            ${zone.abbreviation}
                          </span>
                          `
                        }
                      </div>
                    `
                      )
                      .join('')}
                  </div>
                  `
                  }

                  <!-- Profile Image and Badge Information -->
                  <div class="profile-info" style="display: flex; flex-direction: column; align-items: center; text-align: center; width:35%">
                    ${
                      user.profileImage
                        ? `<img src="${user.profileImage}" alt="Profile" style="
                            width: 153.3px;
                            height: 195px;
                            object-fit: cover;
                          " />`
                        : `<div class="profile-image" style="
                            width: 153.3px;
                            height: 195px;
                            background-color: #6b7280;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            font-size: ${scale * 0.75}rem;
                            color: black;
                          ">
                          <span>Uploaded Image</span>
                      </div>`
                    }
                    <div class="profile-details" style="display: flex; font-size: ${
                      scale * 0.75
                    }rem; color: #808080; margin-top: ${10 * scale}px;">
                      ${user.regNumber}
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
                            }; text-align: center; color: #881439; width: 99%;">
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

    const allBadges = approvedUsers
      .map((_, index) => printUserBadges(index))
      .join('');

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
            gap: 0.5rem;
            width: 100%;
          }
          .zone {
            position: relative;
            display: flex;
            width: 100%;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            padding: 8px;
            font-size: 0.75rem;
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
            padding: 5px;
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
        approvedUsers.forEach((user) => {
          if (user) {
            incrementPrint({
              userId: Number(user.userId),
              subRoleCategoryId: Number(user.subRoleCategoryId)
            });
          }
        });
      };
    }
    onClose();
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
            {profileRoute !== '/supervisor' && (
              <Button className="bg-maroon" onClick={handlePrintSingle}>
                Print Badge
              </Button>
            )}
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
            {profileRoute !== '/supervisor' && (
              <Button className="bg-maroon" onClick={handlePrint}>
                Print Badges
              </Button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default BadgeContainer;
