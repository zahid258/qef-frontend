import { X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import DisableIcon from '@/public/lock-slash.svg';
import EditIcon from '@/public/edit.svg';
import {
  BedgeStatus,
  status as statusName
} from '@/constants/StaticText/supervisor';
import { CustomUser } from '@/auth.config';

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
  const { data: session } = useSession();
  const person = session?.user as CustomUser;
  const role = person?.role;
  const {
    id,
    name,
    email,
    phoneNumber,
    roleCategory,
    subRoleCategory,
    printStatus,
    printCount,
    passportNumber,
    nationality,
    gender,
    status,
    badgeStatus
  } = user;

  if (phoneNumber) {
    // TODO
  }
  const [collectionStatus, setCollectionStatus] = useState<string>(
    user.printStatus ? 'Collected' : 'Not Collected'
  );

  const handleCollectionStatusChange = () => {
    toast.success(
      `The Collection Status of ${user.firstName} ${user.lastName} has been updated.`
    );
  };

  return (
    <>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-normal text-gray-800">
          Individual Details
        </h2>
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
              src="/profile-image.jpeg"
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
                onClick={() => {}}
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
              <div className="flex justify-between">
                <div className="inputRadio flex flex-col items-start justify-between gap-2">
                  <div className="flex gap-2">
                    <input
                      type="radio"
                      name="collectionStatus"
                      id="collected"
                      value="Collected"
                      checked={collectionStatus === 'Collected'}
                      onChange={(e) => {
                        if (role === 'Super Admin' || role == 'Admin') {
                          setCollectionStatus(e.target.value);
                        }
                      }}
                    />
                    <label htmlFor="collected">Collected</label>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="radio"
                      name="collectionStatus"
                      id="notCollected"
                      value="Not Collected"
                      checked={collectionStatus === 'Not Collected'}
                      onChange={(e) => {
                        if (role === 'Super Admin' || role == 'Admin') {
                          setCollectionStatus(e.target.value);
                        }
                      }}
                    />
                    <label htmlFor="notCollected">Not Collected</label>
                  </div>
                </div>
                {(role === 'Super Admin' || role === 'Admin') && (
                  <Image
                    onClick={handleCollectionStatusChange}
                    src="/saveButton.png"
                    alt=""
                    width={50}
                    height={50}
                    className="cursor-pointer"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
            <h3 className="text-xs font-semibold text-gray-600">
              CONTACT INFORMATION
            </h3>
            <div className="mt-2 text-sm text-gray-700">
              <p>
                {email && 'Email Address:'} {email || ''}
              </p>
              <p>
                {' '}
                {phoneNumber && 'Phone Number:'} {phoneNumber || ''}
              </p>
            </div>
          </div>

          {/* Personal Information */}
          <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
            <h3 className="text-xs font-semibold text-gray-600">
              PERSONAL INFORMATION
            </h3>
            <div className="mt-2 grid grid-cols-2 gap-y-2 text-sm text-gray-700">
              <div>{passportNumber && 'QID/Passport No.'}</div>
              <div>{passportNumber ?? ''}</div>
              <div>{nationality && 'Nationality'}</div>
              <div>{nationality ?? ''}</div>
              <div>{gender && 'Gender'}</div>
              <div>{gender ?? ''}</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SupervisorFullDetail;
