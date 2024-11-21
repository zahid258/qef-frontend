import React from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import EditIcon from '@/public/edit.svg';
import DisableIcon from '@/public/lock-slash.svg';
import {
  BedgeStatus,
  status as statusName
} from '@/constants/StaticText/supervisor';
interface SupervisorFullDetailProps {
  user: any;
  onClose: () => void;
  onEditClick: () => void;
}

const SupervisorFullDetail: React.FC<SupervisorFullDetailProps> = ({
  user,
  onClose,
  onEditClick
}) => {
  // Destructuring
  const {
    id,
    parent_id,
    name,
    email,
    phoneNumber,
    first_name,
    last_name,
    profileImage,
    roleCategoryId,
    roleCategory,
    subRoleCategoryId,
    subRoleCategory,
    printStatus,
    printCount,
    collected,
    passportNumber,
    nationality,
    gender,
    supervisor,
    affiliation,
    designation,
    userId,
    regNumber,
    firstName,
    lastName,
    roleCategoryName,
    subRoleName,
    badge,
    status,
    badgeStatus,
    createdAt
  } = user;
  if (phoneNumber) {
    console.log(phoneNumber);
  }
  return (
    <div className="w-[60%]">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-normal text-gray-800">User Details</h2>
        <button onClick={onClose} className="text-gray-600 hover:text-gray-800">
          <X />
        </button>
      </div>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col rounded-xl bg-white p-4 ">
          <span className="text-xs uppercase text-black50">
            Registration Status
          </span>
          <div className="mt-2 grid grid-cols-2 gap-y-2 text-sm text-gray-700">
            <div className="text-base">Registration Status</div>
            {status === 1 ? (
              <span className="tealGreen-style inline-block w-fit min-w-[120px] rounded-xl px-3 py-1 text-center text-[14px] font-normal text-[#3EAA9C]">
                {statusName.Accepted}
              </span>
            ) : status === 0 ? (
              <span className="gray-style inline-block w-fit min-w-[120px] rounded-xl px-3 py-1 text-center text-[14px] font-normal ">
                {statusName.Invited}
              </span>
            ) : status === 2 ? (
              <span className="golden-style inline-block w-fit min-w-[120px] rounded-xl px-3 py-1 text-center text-[14px] font-normal ">
                {statusName.Pending}
              </span>
            ) : status === 3 ? (
              <span className="red-style inline-block w-fit min-w-[120px] rounded-xl px-3 py-1 text-center text-[14px] font-normal ">
                {statusName.Rejected}
              </span>
            ) : status === 4 ? (
              <span className="gray-style inline-block w-fit  min-w-[120px] rounded-xl px-3 py-1 text-center text-[14px] font-normal ">
                {statusName.Inactive}
              </span>
            ) : null}
            <div className="text-base">Badge Status</div>
            {badgeStatus === 1 ? (
              <span className="tealGreen-style inline-block w-fit min-w-[120px] rounded-xl  px-3 py-1 text-center text-[14px] font-normal ">
                {BedgeStatus.Printed}
              </span>
            ) : badgeStatus === 0 ? (
              <span className="gray-style inline-block w-fit min-w-[120px] rounded-xl   px-3 py-1 text-center text-[14px] font-normal ">
                {BedgeStatus.NotPrinted}
              </span>
            ) : badgeStatus === 2 ? (
              <span className="red-style inline-block w-fit min-w-[120px] rounded-xl  px-3 py-1 text-center text-[14px] font-normal ">
                {BedgeStatus.NotAvailable}
              </span>
            ) : badgeStatus === 3 ? (
              <span className="tealGreen-style inline-block w-fit min-w-[120px] rounded-xl  px-3 py-1 text-center text-[14px] font-normal ">
                {BedgeStatus.Collected}
              </span>
            ) : null}
          </div>
        </div>
        {/* Title and Close Button */}

        {/* Main User Details Container */}
        <div className="h-full flex-grow rounded-xl  bg-charcoal p-6 shadow-lg">
          {/* Profile Information */}
          <div className="mb-6 flex items-center">
            <Image
              width={80}
              height={80}
              src={'/profile-image.jpeg'}
              alt={user.name}
              className="mr-4 h-20 w-20 rounded-full"
            />
            <div className="flex-grow">
              <div className="flex items-center space-x-3">
                <p className="text-xs text-gray-400">{id}</p>
                <p className="text-sm text-green-500">{status}</p>
              </div>
              <h3 className="text-xl font-semibold text-gray-800">{name}</h3>
              <p className="text-gray-600">{subRoleCategory}</p>
              <p className="text-gray-400">{roleCategory}</p>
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

          {/* Additional Information Sections */}
          <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
            <h3 className="text-xs font-semibold text-gray-600">
              BADGE INFORMATION
            </h3>
            <div className="mt-2 grid grid-cols-2 gap-y-2 text-sm text-gray-700">
              <div>Print Status</div>
              <div>{printStatus ? 'Printed' : 'Not Printed'}</div>
              <div>Print Count</div>
              <div>{printCount || '0'}</div>
              <div>Collection Status</div>
              <div>{collected ? 'Collected' : 'Not Collected'}</div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
            <h3 className="text-xs font-semibold text-gray-600">
              CONTACT INFORMATION
            </h3>
            <div className="mt-2 text-sm text-gray-700">
              <p>Email Address: {email}</p>
              <p>Phone Number: {phoneNumber || 'N/A'}</p>
            </div>
          </div>

          {/* Personal Information */}
          <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
            <h3 className="text-xs font-semibold text-gray-600">
              PERSONAL INFORMATION
            </h3>
            <div className="mt-2 grid grid-cols-2 gap-y-2 text-sm text-gray-700">
              <div>QID/Passport No.</div>
              <div>{passportNumber || 'N/A'}</div>
              <div>Nationality</div>
              <div>{nationality || 'N/A'}</div>
              <div>Gender</div>
              <div>{gender || 'N/A'}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupervisorFullDetail;
