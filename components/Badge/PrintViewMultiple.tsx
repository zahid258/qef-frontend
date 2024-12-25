import toast from 'react-hot-toast';
import { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import styled from 'styled-components';
import BadgeMultiple from '@/components/Badge/BadgeMultiple';
import { Button } from '@/components/ui/button';
import { CustomUser } from '@/auth.config';
import { BadgeSize } from '../pages/badge-configuration/badge-preview';
import { PaperScaleSize } from './Badge.helper';

type Props = {
  users: any;
  selectedTemplate: any;
  subRefs?: any;
};

type StyledProps = {
  $paperSize?: BadgeSize;
};

const PrintViewMultiple = ({ users, selectedTemplate, subRefs }: Props) => {
  const router = useRouter();
  const badgesRef = useRef<HTMLDivElement>(null);
  const doPrint = useReactToPrint({ contentRef: badgesRef });

  // const { mutate: incrementPrint } = useIncrementPrintCount({
  //   token
  // });

  const { data: session } = useSession();
  const person = session?.user as CustomUser;
  const role = person?.role;

  //user with status not approved
  const unapprovedUsers = users.filter(
    (user: any) => user.status !== 'approved'
  );

  //user with status not approved
  const approvedUsers = users.filter((user: any) => user.status === 'approved');

  const handlePrint = () => {
    if (!approvedUsers.length) {
      toast.error(
        'Badges cannot be printed. Not a single user status is approved.'
      );
      return;
    }

    if (unapprovedUsers.length > 0) {
      toast.error(
        `Skipped printing badges for ${unapprovedUsers.length} user(s) as their status is not approved.`
      );
    }

    doPrint();
    return;

    // const allBadges = approvedUsers
    //   .map((_, index) => printUserBadges(index))
    //   .join('');

    // // Increment the print count for each user
    // approvedUsers.forEach((user) => {
    //   if (user) {
    //     incrementPrint({
    //       userId: Number(user.userId),
    //       subRoleCategoryId: Number(user.subRoleCategoryId)
    //     });
    //   }
    // });
  };

  const profileRoute =
    role === 'Super Admin'
      ? '/dashboard/users'
      : role === 'Supervisor'
      ? '/supervisor'
      : role === 'Admin'
      ? '/dashboard/users'
      : '/';

  return (
    <div className="w-[100%]">
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-xl font-normal text-gray-900">Badge Preview</h1>
      </div>

      {/* Preview List */}
      <PreviewWrapper
        className="h-[79vh] w-[100%] overflow-scroll"
        $paperSize={selectedTemplate?.fields.size || 'A4'}
      >
        <BadgeMultiple
          printRef={badgesRef}
          subRefs={subRefs}
          allUsers={approvedUsers}
          bgImage={selectedTemplate?.fields.logo}
          paperSize={selectedTemplate?.fields.size || 'A4'}
        />
      </PreviewWrapper>

      {/* Actions */}
      <div className="mt-3 flex gap-3">
        <Button
          className="bg-gray-300 text-black hover:bg-gray-100"
          onClick={() => router.push(profileRoute)}
        >
          Cancel
        </Button>
        <Button className="bg-maroon" onClick={() => router.push(profileRoute)}>
          Add More
        </Button>
        {profileRoute !== '/supervisor' && (
          <Button className="bg-maroon" onClick={handlePrint}>
            Print Badges
          </Button>
        )}
      </div>
    </div>
  );
};

const PreviewWrapper = styled.div<StyledProps>`
  position: relative;
  background-color: rgba(0, 0, 0, 0.062);
  .badge-multiple-wrapper {
    position: absolute;
    transform: ${(props) =>
      props.$paperSize
        ? `scale(${PaperScaleSize?.[props.$paperSize]})`
        : `scale(1)`};
    transform-origin: top left;
    float: left;
    margin-bottom: -30rem;
  }
`;

export default PrintViewMultiple;
