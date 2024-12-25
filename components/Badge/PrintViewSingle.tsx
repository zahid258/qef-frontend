import { useSession } from 'next-auth/react';
import toast from 'react-hot-toast';
import { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import styled from 'styled-components';
import { CustomUser } from '@/auth.config';
import { useIncrementPrintCount } from '@/react-query/hooks/users/useIncrementPrintCount';
import { Button } from '../ui/button';
import { BadgeSize } from '../pages/badge-configuration/badge-preview';
import BadgePreview from './BadgePreview';
import { PaperScaleSize } from './Badge.helper';

type Props = {
  user: any;
  selectedTemplate: any;
  onClose: () => void;
};

type StyledProps = {
  $paperSize?: BadgeSize;
};

const PrintViewSingle = ({ user, selectedTemplate, onClose }: Props) => {
  const badgeRef = useRef<HTMLDivElement>(null);
  const { data: session } = useSession();
  const person = session?.user as CustomUser;
  const token = person?.token;

  const { mutate: incrementPrint } = useIncrementPrintCount({
    token: token || ''
  });

  const doPrint = useReactToPrint({ 
    contentRef: badgeRef,
    onAfterPrint: () => {
      if (user && user?.status === 'approved') {
        incrementPrint({
          userId: Number(user.id) || Number(user.userId),
          subRoleCategoryId: Number(user.subRoleCategoryId)
        });
      }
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
      <PreviewWrapper
        className="max-h-[69vh] min-h-[60vh] w-[100%] overflow-scroll"
        $paperSize={selectedTemplate?.fields.size || 'A4'}
      >
        <BadgePreview
          printRef={badgeRef}
          paperSize={selectedTemplate?.fields.size || 'A4'}
          bgImage={selectedTemplate?.fields.logo}
          user={user}
        />
      </PreviewWrapper>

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

const PreviewWrapper = styled.div<StyledProps>`
  position: relative;
  background-color: rgba(0, 0, 0, 0.01);
  .badge-preview-paper {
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

export default PrintViewSingle;
