'use client';
import { X } from 'lucide-react';
import Image from 'next/image';
// import Link from 'next/link';
import Link from 'next/link';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import Edit from '@/public/edit.svg';
import Disable from '@/public/lock-slash.svg';
import PreviewBadges from '@/public/personalcard.svg';

interface UserDetailsProps {
  user: IUser;
  onClose: () => void;
  // setBadge: any;
  // setBadgeOpen: any;
  onUpdate: (updatedUser: IUser) => void;
  onEditUser: (user: IUser) => void;
}

const UserDetails = ({
  user,
  onClose,
  onEditUser // setBadge,
} // setBadgeOpen
  : UserDetailsProps) => {
  return (
    <div className="w-full rounded-lg px-3 pb-5">
      {/* Header */}
      <div className="mb-6 flex items-center  justify-between">
        <h2 className="mb-2 text-xl text-gray-800">User Details</h2>
        <button className="focus:outline-none" onClick={onClose}>
          <X className="text-gray-600" />
        </button>
      </div>

      {/* Profile Section with Icons */}
      <div className="h-full w-full rounded-lg bg-charcoal p-3">
        <div className="mb-6 flex items-center">
          {/* Profile Image */}
          <Image
            width={64}
            height={64}
            src="/profile-image.jpeg"
            alt={`${user?.firstName} ${user?.lastName}`}
            className="mr-4 h-16 w-16 rounded-full"
          />

          {/* User Info */}
          <div className="flex-grow">
            {/* User ID and Status */}
            <div className="flex items-center space-x-2 text-xs text-gray-500">
              <span>{user.userId.toString()}</span>
              <span className="text-green-500">● {user.status}</span>
            </div>

            {/* User Name */}
            <h3 className="text-lg font-semibold text-gray-800">
              {user.firstName} {user.lastName}
            </h3>

            {/* Sub Role Category */}
            <p className="text-sm text-gray-500">{user.subRoleName}</p>

            {/* Role Category */}
            <p className="text-xs text-gray-400">{user.roleCategoryName}</p>
          </div>

          {/* Action Icons */}
          <div className="flex space-x-3 text-gray-500">
            {/* Preview Badge */}
            <Link
              onClick={onClose}
              className="hover:text-gray-700"
              href={`/dashboard/users/${user.userId}`}
            >
              <Image
                src={PreviewBadges}
                alt="Preview Badge"
                className="h-5 w-5"
              />
            </Link>
            {/* <div
              onClick={async () => {
                setBadge(user);
                setBadgeOpen(true);
              }}
              className="hover:text-gray-700"
            >
              <Image
                src={PreviewBadges}
                alt="Preview Badge"
                className="h-5 w-5"
              />
            </div> */}
            {/* Disable */}
            <button className="hover:text-gray-700">
              <Image src={Disable} alt="Disable" className="h-5 w-5" />
            </button>

            {/* Edit */}
            <button
              onClick={() => onEditUser(user)}
              className="hover:text-gray-700"
            >
              <Image src={Edit} alt="Edit" className="h-5 w-5" />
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
        <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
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
  );
};

export default UserDetails;
