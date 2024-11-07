'use client';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import Badge from '@/public/example-badge.png';
import { Edit3, Trash2, X } from 'lucide-react';
import Image from 'next/image';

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
  return (
    <div className="flex h-full w-full space-x-4 p-6">
      {/* Left Side: User Details */}
      <div className="w-2/3">
        {/* Title outside the container */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">User Details</h2>
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-gray-800"
          >
            <X />
          </button>
        </div>

        {/* Main container for User Details */}
        <div className="rounded-lg bg-white p-6 shadow-lg">
          {/* Profile Information */}
          <div className="mb-6 flex items-center">
            <img
              src={user.profileImage || '/default-avatar.png'}
              alt={`${user.first_name} ${user.last_name}`}
              className="mr-4 h-20 w-20 rounded-full"
            />
            <div>
              <p className="text-xs text-gray-400">{user.id}</p>
              <p className="text-sm text-green-500">{user.status}</p>
              <h3 className="text-xl font-semibold text-gray-800">{`${user.first_name} ${user.last_name}`}</h3>
              <p className="text-gray-600">{user.subRoleCategory}</p>
              <p className="text-gray-400">{user.roleCategory}</p>
            </div>
            <div className="ml-auto flex space-x-3">
              <button
                className="text-gray-500 hover:text-gray-700"
                onClick={onEditClick}
              >
                <Edit3 className="h-5 w-5" />
              </button>
              <button
                className="text-gray-500 hover:text-gray-700"
                onClick={() => console.log('Delete user')}
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Badge Information */}
          <div className="mb-6 rounded-lg bg-gray-50 p-4">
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
          <div className="mb-6 rounded-lg bg-gray-50 p-4">
            <h3 className="text-xs font-semibold text-gray-600">
              CONTACT INFORMATION
            </h3>
            <div className="mt-2 text-sm text-gray-700">
              <p>Email Address: {user.email}</p>
              <p>Phone Number: {user.phoneNumber || 'N/A'}</p>
            </div>
          </div>

          {/* Personal Information */}
          <div className="mb-6 rounded-lg bg-gray-50 p-4">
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
          <div className="rounded-lg bg-gray-50 p-4">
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
      <div className="w-1/3">
        {/* Title outside the container */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">Badge Preview</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X />
          </button>
        </div>

        {/* Main container for Badge Preview */}
        <div className="rounded-lg text-white shadow-lg">
          <Image src={Badge} alt="Badge Preview" width={620} height={820} />

          <button className="mt-10 w-full justify-center rounded-lg bg-maroon py-3 font-semibold text-white transition hover:bg-darkmaroon">
            Print Badge
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserFullDetails;
