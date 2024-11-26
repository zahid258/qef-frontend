import { X } from 'lucide-react';
import { useSession } from 'next-auth/react';
// import { Key } from 'readline';

// import Image from 'next/image';
import { useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import Image from 'next/image';
import { CustomUser } from '@/auth.config';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import EditIcon from '@/public/edit.svg';
import DisableIcon from '@/public/lock-slash.svg';
import { useIncrementPrintCount } from '@/react-query/hooks/users/useIncrementPrintCount';
import PrintBadgeModal from './modal/print-badge-modal';
import BadgePreview, {
  badgeDimensions
} from './pages/badge-configuration/badge-preview';

interface UserFullDetailsProps {
  redirect?: boolean;
  user: IUser;
  onClose: () => void;
  onEditClick?: () => void;
}

const UserFullDetails = ({
  user,
  onClose,
  redirect,
  onEditClick
}: UserFullDetailsProps) => {
  const badgeRef = useRef<HTMLDivElement>(null);

  const { data: session } = useSession();
  const person = session?.user as CustomUser;
  const token = person?.token;

  const { mutate: incrementPrint } = useIncrementPrintCount({
    token
  });

  const handlePrint = useReactToPrint({
    contentRef: badgeRef,
    documentTitle: `${user.first_name}_${user.last_name}_Badge`,
    onAfterPrint: () => {
      // Increment the print count after printing
      incrementPrint({
        userId: Number(user.userId),
        subRoleCategoryId: Number(user.subRoleCategoryId)
      });
    }
  });

  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);

  return (
    <div className="flex h-screen w-full space-x-4 ">
      {/* Left Side: User Details */}
      {redirect && (
        <div className="flex w-[60%] flex-col">
          <div className="  flex items-center justify-between">
            <h2 className="text-xl font-normal text-gray-800">User Details</h2>
            <button
              onClick={onClose}
              className="text-gray-600 hover:text-gray-800"
            >
              <X />
            </button>
          </div>

          <div className="flex-grow flex-col gap-y-2 flex rounded-lg bg-charcoal p-6 shadow-lg">
            <div className=" flex items-center">
              <Image
                width={80}
                height={80}
                src="/profile-image.jpeg"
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
              <div className="flex space-x-3">
                <button className="text-gray-500 hover:text-gray-700">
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
                <div>{user.collected ? 'Collected' : 'Not Collected'}</div>
              </div>
            </div>

            <div className=" rounded-lg bg-white p-4 shadow-sm">
              <h3 className="text-xs font-semibold text-gray-600">
                CONTACT INFORMATION
              </h3>
              <div className="mt-2 text-sm text-gray-700">
                <p>Email Address: {user.email}</p>
                <p>Phone Number: {user.phoneNumber || 'N/A'}</p>
              </div>
            </div>

            <div className=" rounded-lg bg-white p-4 shadow-sm">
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
      )}

      {/* Right Side: Badge Preview */}
      <div className={`flex flex-col just ${redirect ? 'w-[40%]' : ' w-[100%]'} h-full `}>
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
        <BadgePreview
          ref={badgeRef}
          previewImage={user?.badge?.logo}
          isEditing={false}
          selectedSize="A4"
          badgeDimensions={badgeDimensions}
          user={user}
          hide={true}
        />

        <button
          className="mt-4 w-full rounded-lg bg-maroon py-3 font-semibold text-white hover:bg-darkmaroon"
          onClick={() => setIsPrintModalOpen(true)}
        >
          Print Badge
        </button>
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
