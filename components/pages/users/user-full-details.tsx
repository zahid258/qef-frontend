import { X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { useReactToPrint } from 'react-to-print';
import { useIncrementPrintCount } from '@/react-query/hooks/users/useIncrementPrintCount';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import PrintBadgeModal from '@/components/modal/print-badge-modal';
import { CustomUser } from '@/auth.config';
import BadgePreview, {
  badgeDimensions
} from '../badge-configuration/badge-preview';

export interface UserFullDetailsProps {
  redirect?: boolean;
  user: IUser;
  onClose: () => void;
  onEditClick?: () => void;
  accreditation?: boolean;
}

const UserFullDetails = ({
  user,
  onClose,
  redirect,
  accreditation = false
}: UserFullDetailsProps) => {
  const badgeRef = useRef<HTMLDivElement>(null);

  const { data: session } = useSession();
  const person = session?.user as CustomUser;
  const token = person?.token;
  const role = person?.role;

  const { mutate: incrementPrint } = useIncrementPrintCount({
    token
  });

  const handlePrint = useReactToPrint({
    contentRef: badgeRef,
    documentTitle: `${user.first_name}_${user.last_name}_Badge`,
    onAfterPrint: () => {
      incrementPrint({
        userId: Number(user.userId),
        subRoleCategoryId: Number(user.subRoleCategoryId)
      });
    }
  });

  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [collectionStatus, setCollectionStatus] = useState<string>(
    user.printStatus ? 'Collected' : 'Not Collected'
  );

  const handleCollectionStatusChange = () => {
    toast.success(
      `The Collection Status of ${user.firstName} ${user.lastName} has been updated.`
    );
  };

  return (
    <div
      className={`flex ${
        accreditation ? 'h-[600px] p-4' : 'h-screen'
      }    w-full space-x-4 `}
    >
      {/* Left Side: User Details */}
      {redirect && (
        <div className="flex w-[60%] flex-col">
          <div className="  flex items-center justify-between">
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

          <div className="flex flex-grow flex-col gap-y-2 rounded-lg bg-charcoal p-6 shadow-lg">
            <div className=" flex items-center">
              <Image
                width={80}
                height={80}
                src={user.profileImage || '/user.jpeg'}
                alt={user.name}
                className="mr-4 h-20 w-20 rounded-full"
              />
              <div className="flex-grow">
                <div className="flex items-center space-x-3">
                  <p className="text-xs text-gray-400">
                    {user.userId as string}
                  </p>
                  <p className="text-sm text-green-500">{user.status}</p>
                </div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {user.name}
                </h3>
                <p className="text-gray-600">{user.subRoleCategory}</p>
                <p className="text-gray-400">{user.roleCategory}</p>
              </div>
            </div>

            <div className=" rounded-lg bg-white p-4 shadow-sm">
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
            {(user.phoneNumber || user.email) && (
              <div className=" rounded-lg bg-white p-4 shadow-sm">
                <h3 className="text-xs font-semibold text-gray-600">
                  CONTACT INFORMATION
                </h3>
                <div className="mt-2 text-sm text-gray-700">
                  <p>
                    {user.email && 'Email Address:'} {user.email || ''}
                  </p>
                  <p>
                    {' '}
                    {user.phoneNumber && 'Phone Number:'}{' '}
                    {user.phoneNumber || ''}
                  </p>
                </div>
              </div>
            )}
            {(user.passportNumber || user.nationality || user.gender) && (
              <div className=" rounded-lg bg-white p-4 shadow-sm">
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
      )}

      {/* Right Side: Badge Preview */}
      <div className={`flex flex-col ${redirect ? 'w-[40%]' : ' w-[100%]'} `}>
        {/* Title for Badge Preview */}
        {!accreditation && (
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-normal text-gray-800">Badge Preview</h2>
            <button
              onClick={onClose}
              className="text-gray-600 hover:text-gray-800"
            >
              <X />
            </button>
          </div>
        )}
        {/* BadgePreview Component */}
        <BadgePreview
          ref={badgeRef}
          previewImage={user?.badge?.logo}
          isEditing={false}
          selectedSize="A4"
          badgeDimensions={badgeDimensions}
          user={user}
          hide={true}
          accreditation={accreditation}
        />
        {!accreditation && user?.badge?.logo && (
          <button
            className="mt-4 w-full rounded-lg bg-maroon py-3 font-semibold text-white hover:bg-darkmaroon"
            onClick={() => setIsPrintModalOpen(true)}
          >
            Print Badge
          </button>
        )}
      </div>

      <PrintBadgeModal
        isModalOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
        onPrint={handlePrint}
        userId={user.userId as string}
      />
    </div>
  );
};

export default UserFullDetails;
