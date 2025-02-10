'use client';

import { useSession } from 'next-auth/react';
import toast from 'react-hot-toast';
import { useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import { CustomUser } from '@/auth.config';
import { useIncrementPrintCount } from '@/react-query/hooks/users/useIncrementPrintCount';
import { Button } from '../ui/button';
import BadgePreview from './BadgePreview';
import BadgePreviewWrapper from './BadgePreviewWrapper';

type Props = {
  user: any;
  selectedTemplate: any;
  onClose: () => void;
};

const PrintViewSingle = ({ user, selectedTemplate, onClose }: Props) => {
  const [isPrinting, setIsPrinting] = useState(false);

  const badgeRef = useRef<HTMLDivElement>(null);
  const { data: session } = useSession();
  const person = session?.user as CustomUser;
  const token = person?.token;

  const { mutateAsync: incrementPrint } = useIncrementPrintCount({
    token: token
  });

  const doPrint = useReactToPrint({
    contentRef: badgeRef,
    onBeforePrint: () => {
      return new Promise<void>((resolve) => {
        setIsPrinting(true);
        resolve();
      });
    },
    onAfterPrint: async () => {
      if (!isPrinting) {
        return; // If print wasn't started (e.g., user canceled), don't increment count
      }

      if (user && user?.status === 'approved') {
        try {
          await incrementPrint({
            users: [
              {
                userId: Number(user.id) || Number(user.userId),
                subRoleCategoryId: Number(user.subRoleCategoryId)
              }
            ]
          });

          console.log('Print count incremented successfully for the user.');
        } catch (error) {
          console.error('Error during print count increment for user:', error);
          toast.error('Failed to increment print count for the user.');
        }
      }

      setIsPrinting(false); // Reset the printing state after the process is complete
    }
  });
  const role = person?.role;

  const profileRoute =
    role === 'Super Admin'
      ? '/dashboard/users'
      : role === 'Supervisor'
      ? '/supervisor'
      : role === 'Admin'
      ? '/dashboard/users'
      : '/';

  const handlePrint = () => {
    if (user) {
      if (user?.status !== 'approved') {
        toast.error(
          'Badge cannot be printed. Individual status is not approved.'
        );
        return;
      }

      doPrint();
      return;
    }
  };

  return (
    <div className="w-[100%]">
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-xl font-normal text-gray-900">Badge Preview</h1>
      </div>

      {/* Preview List */}
      <BadgePreviewWrapper
        height="69vh"
        paperSize={selectedTemplate?.fields.size || 'A4'}
      >
        <BadgePreview
          printRef={badgeRef}
          paperSize={selectedTemplate?.fields.size || 'A4'}
          bgImage={selectedTemplate?.fields.logo}
          user={user}
        />
      </BadgePreviewWrapper>

      {/* Actions */}
      <div className="mt-3 flex gap-3">
        <Button
          onClick={onClose}
          className="bg-gray-300 text-black hover:bg-gray-100"
        >
          Cancel
        </Button>
        {profileRoute !== '/supervisor' && (
          <Button className="bg-maroon" onClick={handlePrint}>
            Print Badge
          </Button>
        )}
      </div>
    </div>
  );
};

export default PrintViewSingle;
