'use client';
import { Key } from 'readline';
import { X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import Edit from '@/public/edit.svg';
import Disable from '@/public/lock-slash.svg';
import PreviewBadges from '@/public/personalcard.svg';
import { useEnableDisableAdminUser } from '@/react-query/hooks/adminUser/useEnableDIsableAdmin';
import DisableBadgeModal from './modal/disable-badge-modal';
import { Badge } from './ui/badge';

interface UserDetailsProps {
  user: any;
  requestUser?: boolean;
  onClose: () => void;
  onUpdate: (updatedUser: IUser) => void;
  onEditUser: (user: IUser) => void;
}

const UserDetails = ({
  user,
  onClose,
  requestUser,
  onEditUser
}: UserDetailsProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: session } = useSession();
  const currentUser = session?.user as CustomUser;
  const token = currentUser?.token;
  const role = currentUser?.role;

  const { mutate: updateAdminStatus } = useEnableDisableAdminUser({ token });

  const handleDisableUser = (userId: Key | string | number) => {
    updateAdminStatus({
      userId: typeof userId === 'number' ? userId : +userId,
      status: 'pending'
    });
    toast.success('Individual disabled successfully.');
    setIsModalOpen(false);
  };
  const [collectionStatus, setCollectionStatus] = useState<string>(
    user.printStatus ? 'Collected' : 'Not Collected'
  );

  const handleCollectionStatusChange = () => {
    toast.success(
      `The Collection Status of ${user.firstName} ${user.lastName} has been updated.`
    );
  };

  return (
    <div className="no-scrollbar h-auto w-full overflow-auto">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="mb-2 text-xl text-gray-800">Individual Details</h2>
        <button className="focus:outline-none" onClick={onClose}>
          <X className="text-gray-600" />
        </button>
      </div>
      {requestUser && (
        <div className="mb-4 flex w-full flex-col justify-start  gap-y-4 rounded-lg bg-white p-3">
          <span className="text-sm text-black">Registration Status</span>
          <div className="flex gap-x-10">
            <span>Registration Status</span>
            <Badge
              className={`flex min-w-[100px] items-center justify-center border py-1 ${
                user.status === 'pending' ? 'golden-style' : 'red-style'
              }`}
            >
              {user.status === 'approved'
                ? 'Rejected'
                : user.status === 'pending'
                ? 'Pending'
                : 'Rejected'}
            </Badge>
          </div>
          {user.status !== 'pending' && (
            <div className="flex gap-x-10">
              <span className="text-nowrap">Reason for Rejection</span>
              <p className="text-gray-400">{user.rejectedReason}</p>
            </div>
          )}
        </div>
      )}
      {/* Profile Section with Icons */}
      <div className="h-full w-full rounded-lg bg-charcoal p-3">
        <div
          className={`mb-6 flex ${
            requestUser ? ' items-start justify-start ' : 'items-center'
          }   gap-x-2`}
        >
          {/* Profile Image */}
          <Image
            width={64}
            height={64}
            src={user.profileImage || '/user.jpeg'}
            alt={`${user?.firstName} ${user?.lastName}`}
            className={`${
              requestUser
                ? 'h-[120px] w-[120px] !rounded'
                : 'h-16 w-16 rounded-full '
            } `}
          />

          {/* User Info */}
          <div className="flex-grow">
            {/* User ID and Status */}
            <div className="flex items-center space-x-2 text-xs text-gray-500">
              <span>{user.userId.toString()}</span>
              {!requestUser && (
                <span className="text-green-500">● {user.status}</span>
              )}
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
            {!requestUser && role !== 'Supervisor' && (
              <>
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
                <button
                  className="hover:text-gray-700"
                  onClick={() => setIsModalOpen(true)}
                >
                  <Image src={Disable} alt="Disable" className="h-5 w-5" />
                </button>
              </>
            )}

            {/* Edit */}
            {role !== 'Supervisor' && (
              <button
                onClick={() => onEditUser(user)}
                className="hover:text-gray-700"
              >
                <Image src={Edit} alt="Edit" className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        {/* Badge Information */}
        {!requestUser && (
          <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
            <h3 className="text-xs font-semibold text-gray-600">
              BADGE INFORMATION
            </h3>
            <div className="mt-2 grid grid-cols-2 gap-y-2 text-sm text-gray-700">
              <div>Print Status</div>
              <div>{user.printStatus ? 'Printed' : 'Not Printed'}</div>
              <div> Print Count</div>
              <div>{user.printCount}</div>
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
        )}

        {/* Contact Information */}
        {(user.phoneNumber || user.email) && (
          <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
            <h3 className="text-xs font-semibold text-gray-600">
              CONTACT INFORMATION
            </h3>
            <div className="mt-2 text-sm text-gray-700">
              <p>
                {user.email && 'Email Address:'} {user.email || ''}
              </p>
              <p>
                {' '}
                {user.phoneNumber && 'Phone Number:'} {user.phoneNumber || ''}
              </p>
            </div>
          </div>
        )}

        {/* Personal Information */}
        {(user.passportNumber || user.nationality | user.gender) && (
          <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
            <h3 className="text-xs font-semibold text-gray-600">
              PERSONAL INFORMATION
            </h3>
            <div className="mt-2 grid grid-cols-2 gap-y-2 text-sm text-gray-700">
              <div>{user.passportNumber && 'QID/Passport No.'}</div>
              <div>{user.passportNumber ?? ''}</div>
              <div>{user.nationality && 'Nationality'}</div>
              <div>{user.nationality ?? ''}</div>
              <div>{user.gender && 'Gender'}</div>
              <div>{user.gender ?? ''}</div>
            </div>
          </div>
        )}

        {/* Professional Information */}

        {(user.supervisor || user.affiliation || user.designation) && (
          <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
            <h3 className="text-xs font-semibold text-gray-600">
              PROFESSIONAL INFORMATION
            </h3>
            <div className="mt-2 grid grid-cols-2 gap-y-2 text-sm text-gray-700">
              <div>{user.supervisor && 'Supervisor'} </div>
              <div>{user.supervisor || ''}</div>
              <div>{user.affiliation && 'Affiliation'}</div>
              <div>{user.affiliation || ''}</div>
              <div>{user.designation && 'Designation'}</div>
              <div>{user.designation || ''}</div>
            </div>
          </div>
        )}
      </div>

      <DisableBadgeModal
        closeModal={() => setIsModalOpen(false)}
        onConfirm={() => handleDisableUser(user.id)}
        isModalOpen={isModalOpen}
      />
    </div>
  );
};

export default UserDetails;
