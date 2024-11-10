import { forwardRef } from 'react';

export type BadgeSize = 'A4' | 'A5' | 'A6' | 'A7';

export const badgeDimensions: Record<
  BadgeSize,
  { width: number; height: number }
> = {
  A4: { width: 794, height: 1123 },
  A5: { width: 559, height: 794 },
  A6: { width: 397, height: 559 },
  A7: { width: 280, height: 397 }
};

interface BadgePreviewStaticProps {
  previewImage: string | null;
  isEditing: boolean;
  selectedSize: BadgeSize;
  badgeDimensions: Record<BadgeSize, { width: number; height: number }>;
  onPrint?: () => void;
}

// Forward ref to BadgePreview component
const BadgePreviewStatic = forwardRef<HTMLDivElement, BadgePreviewStaticProps>(
  ({ previewImage, isEditing, selectedSize, onPrint }, ref) => {
    const handlePrint = () => {
      if (ref && typeof ref !== 'function' && ref.current) {
        const printContents = ref.current.innerHTML;
        const originalContents = document.body.innerHTML;
        document.body.innerHTML = printContents;
        window.print();
        document.body.innerHTML = originalContents;
        window.location.reload();
      }
    };

    return (
      <>
        <div className="flex w-full items-center justify-start bg-black px-4 py-2">
          <span className="text-lg font-semibold">Design Preview</span>
        </div>
        <div
          ref={ref}
          className={`flex h-full w-full flex-col items-center justify-center rounded-md rounded-t-none ${
            isEditing ? 'bg-maroon' : 'bg-black'
          } text-white`}
        >
          {previewImage || isEditing ? (
            <div
              className="relative my-4 flex flex-col items-center justify-center"
              style={{
                backgroundImage: `url(${previewImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                ...(selectedSize !== 'A4' && {
                  width: `${badgeDimensions[selectedSize].width}px`,
                  height: `${badgeDimensions[selectedSize].height}px`
                })
              }}
            >
              {/* Overlay Access Zones and Badge Information */}
              <div className="flex items-start space-x-4 px-4 text-black">
                <div className="grid grid-cols-2 gap-2">
                  {[...Array(8)].map((_, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center rounded-md bg-gray-500 p-2 text-xs"
                      style={{
                        fontSize: selectedSize === 'A7' ? '0.6rem' : '0.75rem',
                        padding: selectedSize === 'A7' ? '4px' : '8px'
                      }}
                    >
                      Access Zone
                    </div>
                  ))}
                </div>
                <div className="flex flex-col items-center text-black">
                  <div
                    className="relative mb-1 flex items-center justify-center rounded-md bg-gray-500 text-black"
                    style={{
                      height: '160px',
                      width: '160px'
                    }}
                  >
                    <span>Uploaded Image</span>
                  </div>
                  <p className="mt-1 text-xs" style={{ fontSize: '0.75rem' }}>
                    ID: 000000000
                  </p>
                  <p className="text-xs" style={{ fontSize: '0.75rem' }}>
                    Badge #000
                  </p>
                </div>
              </div>
              <div className="mt-4 flex w-full flex-col items-start space-y-2 px-4 text-black">
                {[
                  'FULL NAME',
                  'AFFILIATION',
                  'DESIGNATION',
                  'Role Category',
                  'Sub-Role Category'
                ].map((field, index) => (
                  <div
                    key={index}
                    className="w-1/2 rounded-md bg-gray-500 text-center"
                    style={{
                      padding: selectedSize === 'A7' ? '4px' : '8px',
                      fontSize: selectedSize === 'A7' ? '0.8rem' : '1rem'
                    }}
                  >
                    <p className="font-bold">{field}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <p className="px-4 text-center">
                Please upload a background and click &quot;Preview&quot; to
                preview the design.
              </p>
            </div>
          )}

          {onPrint && (
            <button
              className="mt-4 rounded-md bg-maroon p-2 text-white"
              onClick={handlePrint}
            >
              Print Badge
            </button>
          )}
        </div>
      </>
    );
  }
);

// Set display name for the component
BadgePreviewStatic.displayName = 'BadgePreviewStatic';

export default BadgePreviewStatic;
