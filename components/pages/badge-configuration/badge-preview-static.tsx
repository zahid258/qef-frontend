import { forwardRef } from 'react';
import BadgePreview from '@/components/Badge/BadgePreview';
import BadgePreviewWrapper from '@/components/Badge/BadgePreviewWrapper';
import { BadgeSize } from './badge-preview';

interface BadgePreviewStaticProps {
  previewImage: string | null;
  isEditing: boolean;
  selectedSize: BadgeSize;
  badgeDimensions: Record<
    BadgeSize,
    { widthPercentage: number; heightPercentage: number }
  >;
  hide?: boolean;
  onPrint?: () => void;
  hideTitle?: boolean;
  accreditionPortal?: boolean;
}

const BadgePreviewStatic = forwardRef<HTMLDivElement, BadgePreviewStaticProps>(
  ({ previewImage, isEditing, selectedSize, accreditionPortal }, ref) => {
    return (
      <div className="flex h-full w-full flex-col overflow-hidden rounded-md rounded-t-none bg-black">
        <div className="flex w-full items-center justify-start bg-black px-4 py-2">
          <span className="text-lg font-normal text-white">Badge Preview</span>
        </div>
        <BadgePreviewWrapper
          height="calc(100vh - 16rem)"
          paperSize={selectedSize}
        >
          {previewImage || isEditing ? (
            <BadgePreview
              printRef={ref}
              isBadgeConfiguration
              isAccreditation={accreditionPortal}
              bgImage={previewImage}
              paperSize={selectedSize}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <p className="px-4 text-center">
                Please upload a background and click &quot;Preview&quot; to
                preview the design.
              </p>
            </div>
          )}
        </BadgePreviewWrapper>
      </div>
    );
  }
);

BadgePreviewStatic.displayName = 'BadgePreviewStatic';

export default BadgePreviewStatic;
