import { X } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import BadgePreview from '@/components/Badge/BadgePreview';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import BadgePreviewWrapper from '@/components/Badge/BadgePreviewWrapper';

interface Props {
  user: IUser;
  onClose: () => void;
}

const SupervisorUserFullDetails = ({ user, onClose }: Props) => {
  const badgeRef = useRef<HTMLDivElement>(null);

  const [collectionStatus, setCollectionStatus] =
    useState<string>('Not Collected');

  useEffect(() => {
    if (user && typeof user.collected !== 'undefined') {
      setCollectionStatus(user.collected ? 'Collected' : 'Not Collected');
    }
  }, [user]);

  return (
    <div className="grid w-full grid-cols-2 gap-5">
      {/* Left Side: User Details */}
      <div className="col-span-2 lg:col-span-1">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-normal text-gray-800">
            Individual Details
          </h2>
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-gray-800"
          >
            <X />
          </button>
        </div>

        <div className="flex-grow rounded-lg bg-charcoal p-6 shadow-lg">
          <div className="mb-6 flex items-center">
            <Image
              width={80}
              height={80}
              src={user.profileImage || '/user.jpeg'}
              alt={user.name}
              className="mr-4 h-20 w-20 rounded-full"
            />
            <div className="flex-grow">
              <div className="flex items-center space-x-3">
                <p className="text-xs text-gray-400">{user.userId as string}</p>
                <p className="text-sm text-green-500">{user.status}</p>
              </div>
              <h3 className="text-xl font-semibold text-gray-800">
                {user.name}
              </h3>
              <p className="text-gray-600">{user.subRoleCategory}</p>
              <p className="text-gray-400">{user.roleCategory}</p>
            </div>
          </div>

          <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
            <h3 className="text-xs font-semibold text-gray-600">
              BADGE INFORMATION
            </h3>
            <div className="mt-2 grid grid-cols-2 gap-y-2 text-sm text-gray-700">
              <div>Print Status</div>
              <div>{user.printStatus ? 'Printed' : 'Not Printed'}</div>
              <div>Print Count</div>
              <div>{user.printCount || '0'}</div>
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
                    />
                    <label htmlFor="notCollected">Not Collected</label>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {(user.phoneNumber || user.email) && (
            <div className="mb-6 mt-4 rounded-lg bg-white p-4 shadow-sm">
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
          {(user.passportNumber ||
            user.nationality ||
            user.gender ||
            user.qid ||
            user.feiNumber) && (
            <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
              <h3 className="text-xs font-semibold text-gray-600">
                PERSONAL INFORMATION
              </h3>
              <div className="mt-2 grid grid-cols-2 gap-y-2 text-sm text-gray-700">
                <div>{user.qid && 'QID'}</div>
                <div>{user.qid ?? ''}</div>
                <div>{user.passportNumber && 'Passport No.'}</div>
                <div>{user.passportNumber ?? ''}</div>
                <div>{user.nationality && 'Nationality'}</div>
                <div>{user.nationality ?? ''}</div>
                <div>{user.gender && 'Gender'}</div>
                <div>{user.gender ?? ''}</div>
                <div>{user.feiNumber && 'FEI Number'}</div>
                <div>{user.feiNumber ?? ''}</div>
              </div>
            </div>
          )}

          {(user.supervisor || user.affiliation || user.designation) && (
            <div className="rounded-lg bg-white p-4 shadow-sm">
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
      </div>

      {/* Right Side: Badge Preview */}
      <div className="col-span-2 lg:col-span-1">
        {/* Title for Badge Preview */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-normal text-gray-800">Badge Preview</h2>
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-gray-800"
          >
            <X />
          </button>
        </div>

        {/* BadgePreview Component */}
        <BadgePreviewWrapper
          paperSize="A4"
          scale={0.95}
          height="calc(100vh - 3.5rem)"
        >
          <BadgePreview
            printRef={badgeRef}
            bgImage={user?.badge?.logo}
            paperSize="A4"
            user={user}
          />
        </BadgePreviewWrapper>
      </div>
    </div>
  );
};

export default SupervisorUserFullDetails;
