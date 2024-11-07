'use client';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import Edit from '@/public/edit.svg';
import Badge from '@/public/example-badge.png';
import Disable from '@/public/lock-slash.svg';
import { X } from 'lucide-react';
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
      <div className="w-[60%]">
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
        <div className="rounded-lg bg-charcoal p-6 shadow-lg">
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
                <Image src={Disable} alt="Disable" className="h-5 w-5" />
              </button>
              <button
                className="text-gray-500 hover:text-gray-700"
                onClick={onEditClick}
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
      <div className="w-[40%]">
        {/* Title for Badge Preview */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">Badge Preview</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X />
          </button>
        </div>

        {/* Badge Image and Print Button */}
        <div className="rounded-lg">
          <Image src={Badge} alt="Badge Preview" width={720} height={1020} />
          <button className="mt-10 w-full rounded-lg bg-maroon py-3 font-semibold text-white hover:bg-darkmaroon">
            Print Badge
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserFullDetails;
