import { forwardRef } from 'react';
import BadgePreview from '@/components/Badge/BadgePreview';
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
  accreditionPortal?: boolean;
}

const BadgePreviewStatic = forwardRef<HTMLDivElement, BadgePreviewStaticProps>(
  (
    { previewImage, isEditing, selectedSize, accreditionPortal },
    ref
  ) => {
    return (
      <div className="flex h-full w-full flex-col overflow-hidden rounded-md rounded-t-none bg-black">
          <div className="flex w-full items-center justify-start bg-black px-4 py-2">
            <span className="text-lg font-normal text-white">
              Design Preview
            </span>
          </div>
        <div style={{ width: '100%', height: '42rem', overflow: 'scroll' }}>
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
        </div>
      </div>
    );
  }
);

BadgePreviewStatic.displayName = 'BadgePreviewStatic';

export default BadgePreviewStatic;
