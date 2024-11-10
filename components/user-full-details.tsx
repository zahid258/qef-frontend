'use client';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import EditIcon from '@/public/edit.svg';
import DisableIcon from '@/public/lock-slash.svg';
import { X } from 'lucide-react';
import Image from 'next/image';
import { useRef } from 'react';
import { badgeDimensions } from './badge-preview';

interface UserFullDetailsProps {
  user: IUser;
  onClose: () => void;
  onEditClick: () => void;
}

const UserFullDetails = ({
  user,
  onClose,
  onEditClick
}: UserFullDetailsProps) => {
  const badgeRef = useRef<HTMLDivElement>(null);
  const previewImage = '';

  const handlePrint = () => {
    if (badgeRef.current) {
      const printContents = badgeRef.current.innerHTML;
      const originalContents = document.body.innerHTML;

      document.body.innerHTML = printContents;

      window.print();

      document.body.innerHTML = originalContents;
      window.location.reload();
    }
  };

  return (
    <div className="flex h-full w-full space-x-4 p-6">
      {/* Left Side: User Details */}
      <div className="flex w-[60%] flex-col">
        {/* Title and Close Button */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">User Details</h2>
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-gray-800"
          >
            <X />
          </button>
        </div>

        {/* Main User Details Container */}
        <div className="flex-grow rounded-lg bg-charcoal p-6 shadow-lg">
          {/* Profile Information */}
          <div className="mb-6 flex items-center">
            <Image
              width={80}
              height={80}
              src={user.profileImage || '/default-avatar.png'}
              alt={`${user.first_name} ${user.last_name}`}
              className="mr-4 h-20 w-20 rounded-full"
            />
            <div className="flex-grow">
              <p className="text-xs text-gray-400">{user.id}</p>
              <p className="text-sm text-green-500">{user.status}</p>
              <h3 className="text-xl font-semibold text-gray-800">{`${user.first_name} ${user.last_name}`}</h3>
              <p className="text-gray-600">{user.subRoleCategory}</p>
              <p className="text-gray-400">{user.roleCategory}</p>
            </div>
            <div className="flex space-x-3">
              <button
                className="text-gray-500 hover:text-gray-700"
                onClick={() => console.log('Disable action')}
              >
                <Image src={DisableIcon} alt="Disable" className="h-5 w-5" />
              </button>
              <button
                className="text-gray-500 hover:text-gray-700"
                onClick={onEditClick}
              >
                <Image src={EditIcon} alt="Edit" className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Badge Information */}
          <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
            <h3 className="text-xs font-semibold text-gray-600">
              BADGE INFORMATION
            </h3>
            <div className="mt-2 grid grid-cols-2 gap-y-2 text-sm text-gray-700">
              <div>Print Status</div>
              <div>{user.printStatus ? 'Printed' : 'Not Printed'}</div>
              <div>Print Count</div>
              <div>{user.printCount}</div>
              <div>Collection Status</div>
              <div>{user.collected ? 'Collected' : 'Not Collected'}</div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
            <h3 className="text-xs font-semibold text-gray-600">
              CONTACT INFORMATION
            </h3>
            <div className="mt-2 text-sm text-gray-700">
              <p>Email Address: {user.email}</p>
              <p>Phone Number: {user.phoneNumber || 'N/A'}</p>
            </div>
          </div>

          {/* Personal Information */}
          <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
            <h3 className="text-xs font-semibold text-gray-600">
              PERSONAL INFORMATION
            </h3>
            <div className="mt-2 grid grid-cols-2 gap-y-2 text-sm text-gray-700">
              <div>QID/Passport No.</div>
              <div>{user.passportNumber || 'N/A'}</div>
              <div>Nationality</div>
              <div>{user.nationality || 'N/A'}</div>
              <div>Gender</div>
              <div>{user.gender || 'N/A'}</div>
            </div>
          </div>

          {/* Professional Information */}
          <div className="rounded-lg bg-white p-4 shadow-sm">
            <h3 className="text-xs font-semibold text-gray-600">
              PROFESSIONAL INFORMATION
            </h3>
            <div className="mt-2 grid grid-cols-2 gap-y-2 text-sm text-gray-700">
              <div>Supervisor</div>
              <div>{user.supervisor || 'N/A'}</div>
              <div>Affiliation</div>
              <div>{user.affiliation || 'N/A'}</div>
              <div>Designation</div>
              <div>{user.designation || 'N/A'}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side: Badge Preview */}
      <div className="flex w-[40%] flex-col">
        {/* Title for Badge Preview */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">Badge Preview</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X />
          </button>
        </div>

        {/* Badge Image and Print Button */}
        <div className="flex flex-grow flex-col items-center justify-center bg-black">
          <div
            ref={badgeRef}
            className="relative my-4 flex flex-col items-start justify-center"
            style={{
              backgroundImage: previewImage ? `url(${previewImage})` : 'none',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            {/* Overlay Access Zones and Badge Information */}
            <div className="flex items-start space-x-4 px-4 text-white">
              {/* Access Zones section */}
              <div className="grid grid-cols-2 gap-2">
                {[...Array(8)].map((_, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center rounded-md bg-gray-500 p-2 text-xs"
                    style={{
                      fontSize: '0.75rem',
                      padding: '8px'
                    }}
                  >
                    Access Zone
                  </div>
                ))}
              </div>

              {/* Badge Information */}
              <div className="flex flex-col items-center text-white">
                <div className="relative mb-1 flex h-full w-36 items-center justify-center text-gray-500">
                  <span>Uploaded Image</span>
                </div>
                <p className="mt-1 text-xs" style={{ fontSize: '0.75rem' }}>
                  ID: 000000000
                </p>
                <p className="text-xs" style={{ fontSize: '0.75rem' }}>
                  Badge #000
                </p>
              </div>
            </div>

            {/* Bottom fields in separate boxes */}
            <div className="mt-4 flex w-full flex-col items-start space-y-2 px-4 text-white">
              {[
                {
                  label: 'FULL NAME',
                  value: `${user.first_name} ${user.last_name}`
                },
                { label: 'AFFILIATION', value: user.affiliation },
                { label: 'DESIGNATION', value: user.designation },
                { label: 'Role Category', value: user.roleCategory },
                {
                  label: 'Sub-Role Category',
                  value: user.subRoleCategory || 'N/A'
                }
              ].map(
                (field, index) =>
                  field.value && (
                    <div
                      key={index}
                      className="w-1/2 rounded-md bg-gray-500 text-center"
                      style={{
                        padding: '8px',
                        fontSize: '1rem'
                      }}
                    >
                      <p className="font-bold">{field.value}</p>
                    </div>
                  )
              )}
            </div>
          </div>
        </div>

        <button
          className="mt-4 w-full rounded-lg bg-maroon py-3 font-semibold text-white hover:bg-darkmaroon"
          onClick={handlePrint}
        >
          Print Badge
        </button>
      </div>
    </div>
  );
};

export default UserFullDetails;
