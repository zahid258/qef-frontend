'use client';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import { Edit3, Eye, Lock, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface UserDetailsProps {
  user: IUser;
  onClose: () => void;
  onEditClick: () => void;
}

const UserDetails = ({ user, onClose, onEditClick }: UserDetailsProps) => {
  return (
    <div className="w-full rounded-lg px-3 pb-5">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="mb-2 text-xl text-gray-800">User Details</h2>
        <button className="focus:outline-none" onClick={onClose}>
          <X className="text-gray-600" />
        </button>
      </div>

      {/* Profile Section with Icons */}
      <div className="h-full w-full rounded-lg bg-white p-3">
        <div className="mb-6 flex items-center">
          <Image
            width={64}
            height={64}
            src={user?.profileImage || '/default-avatar.png'} // Placeholder image
            alt={`${user?.first_name} ${user?.last_name}`}
            className="mr-4 h-16 w-16 rounded-full"
          />
          <div className="flex-grow">
            <h3 className="text-lg font-semibold text-gray-800">
              {user.first_name} {user.last_name}
            </h3>
            <p className="text-sm text-gray-500">{user.subRoleCategory}</p>
            <p className="text-xs text-gray-400">{user.roleCategory}</p>
          </div>
          {/* Action Icons */}
          <div className="flex space-x-3">
            <button
              onClick={onEditClick}
              className="text-gray-500 hover:text-gray-700"
            >
              <Edit3 className="h-5 w-5" />
            </button>
            <button
              onClick={() => console.log('Disable action')}
              className="text-gray-500 hover:text-gray-700"
            >
              <Lock className="h-5 w-5" />
            </button>
            <Link href={`/dashboard/users/${user.id}`} passHref>
              <button className="text-gray-500 hover:text-gray-700">
                <Eye className="h-5 w-5" />
              </button>
            </Link>
          </div>
        </div>

        {/* Badge Information */}
        <div className="mb-6 rounded-lg bg-gray-50 p-4 shadow-sm">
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
        <div className="mb-6 rounded-lg bg-gray-50 p-4 shadow-sm">
          <h3 className="text-xs font-semibold text-gray-600">
            CONTACT INFORMATION
          </h3>
          <div className="mt-2 text-sm text-gray-700">
            <p>Email Address: {user.email}</p>
            <p>Phone Number: {user.phoneNumber || 'N/A'}</p>
          </div>
        </div>

        {/* Personal Information */}
        <div className="mb-6 rounded-lg bg-gray-50 p-4 shadow-sm">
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
        <div className="mb-6 rounded-lg bg-gray-50 p-4 shadow-sm">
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
