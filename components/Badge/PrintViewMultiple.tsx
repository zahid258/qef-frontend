'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { useReactToPrint } from 'react-to-print';
import styled from 'styled-components';
import { useIncrementPrintCount } from '@/react-query/hooks/users/useIncrementPrintCount';
import { Button } from '@/components/ui/button';
import BadgeMultiple from '@/components/Badge/BadgeMultiple';
import { CustomUser } from '@/auth.config';
import { useTournament } from '@/context/TournamentContext';
import { useGetAllBadgeTemplates } from '@/react-query/hooks/badges/useGetBadgeTemplates';
import { BadgePaperTypes, PaperScaleSize } from './Badge.helper';

type Props = {
  users: any;
  selectedTemplate: any;
  subRefs?: any;
};

type StyledProps = {
  $paperSize?: BadgePaperTypes;
};

const PrintViewMultiple = ({ users, selectedTemplate, subRefs }: Props) => {
  const router = useRouter();
  const badgesRef = useRef<HTMLDivElement>(null);
  const [isPrinting, setIsPrinting] = useState(false);

  const { data: session } = useSession();
  const person = session?.user as CustomUser;
  const token = person?.token;
  const role = person?.role;

  const { tournamentId } = useTournament();

  const { data: templates } = useGetAllBadgeTemplates(tournamentId, token);

  const { mutateAsync: incrementPrint } = useIncrementPrintCount({
    token: token
  });

  const doPrint = useReactToPrint({
    contentRef: badgesRef,
    onBeforePrint: async () => {
      if (approvedUsers.length === 0) {
        toast.error('No approved users to print badges for.');
        return;
      }
      setIsPrinting(true);
    },
    onAfterPrint: async () => {
      if (!isPrinting) {
        return; // If print wasn't started (e.g., user canceled), don't increment count
      }

      try {
        const usersToIncrement = approvedUsers.map((user: any) => ({
          userId: Number(user.userId),
          subRoleCategoryId: Number(user.subRoleCategoryId)
        }));

        await incrementPrint({ users: usersToIncrement });

        console.log('Print count incremented successfully for all users.');
      } catch (error) {
        console.error('Error during print count increment:', error);
        toast.error('Failed to increment print count for some users.');
      } finally {
        setIsPrinting(false);
      }
    }
  });

  // const doPrint = useReactToPrint({
  //   contentRef: badgesRef,
  //   onBeforePrint: async () => {
  //     if (approvedUsers.length === 0) {
  //       toast.error('No approved users to print badges for.');
  //       return;
  //     }

  //     try {
  //       const usersToIncrement = approvedUsers.map((user: any) => ({
  //         userId: Number(user.userId),
  //         subRoleCategoryId: Number(user.subRoleCategoryId)
  //       }));

  //       // Make the API call with the array of users
  //       await new Promise((resolve, reject) => {
  //         incrementPrint(usersToIncrement, {
  //           onSuccess: resolve,
  //           onError: reject
  //         });
  //       });
  //     } catch (error) {
  //       console.error('Error during the printing process:', error);
  //     }
  //   }
  // });

  //user with status not approved

  const unapprovedUsers = users.filter(
    (user: any) => user.status !== 'approved'
  );

  //user with status not approved
  const approvedUsers = users.filter((user: any) => user.status === 'approved');

  const handlePrint = () => {
    if (!templates || templates?.templates?.length === 0) {
      toast.error('Badge template does not exist for this tournament.');
      return;
    }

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
