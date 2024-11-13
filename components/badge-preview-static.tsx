import { forwardRef } from 'react';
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
}

// Forward ref to BadgePreview component
const BadgePreviewStatic = forwardRef<HTMLDivElement, BadgePreviewStaticProps>(
  ({ previewImage, isEditing, selectedSize, hide, onPrint }, ref) => {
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
        <div className="flex h-full w-full flex-col gap-8">
          <div className="flex w-full items-center justify-start bg-black px-4 py-2">
            <span className="text-lg font-semibold">Design Preview</span>
          </div>
          <div
            ref={ref}
            className={`relative flex h-[580.474px] w-full ${
              selectedSize == 'A4'
                ? 'scale-100'
                : selectedSize == 'A5'
                ? 'scale-95'
                : selectedSize == 'A6'
                ? 'scale-75'
                : selectedSize == 'A7'
                ? 'scale-50'
                : null
            }  mx-auto flex-col items-center justify-center rounded-md rounded-t-none ${
              isEditing ? 'bg-maroon' : 'bg-black'
            } text-white`}
            style={{
              marginTop: '3%'
            }}
          >
            {previewImage || isEditing ? (
              <div
                className=" flex flex-col items-start justify-center"
                style={{
                  backgroundImage: `url(${previewImage})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  width: '100%',
                  height: '100%'
                  // backgroundPosition: 'center',
                  // ...(hide !== true && {
                  //   width: `${badgeDimensions[selectedSize].widthPercentage}%`,
                  //   height: `${badgeDimensions[selectedSize].heightPercentage}%`
                  // })
                }}
              >
                {/* Overlay Access Zones and Badge Information */}
                <div className=" absolute  left-0 w-full max-w-[500px] flex-row">
                  <div className="flex items-start space-x-1 px-4 text-black">
                    <div className="grid grid-cols-2 gap-1">
                      {[...Array(10)].map((_, index) => (
                        <div
                          key={index}
                          className="flex min-w-[100px] items-center justify-center rounded-md bg-gray-500 p-1 text-xs"
                          style={{
                            fontSize:
                              selectedSize === 'A7' ? '0.6rem' : '0.75rem',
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
                      <span className="flex">
                        <p
                          className="text-xs text-gray-500 "
                          style={{ fontSize: '0.75rem' }}
                        >
                          ID: 000000000
                        </p>
                        <p
                          className="ml-1 text-xs text-gray-500"
                          style={{ fontSize: '0.75rem' }}
                        >
                          Badge #000
                        </p>
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 flex  w-full max-w-[80%] flex-col items-start space-y-2 px-4 text-black">
                    {[
                      'FULL NAME',
                      'AFFILIATION',
                      'DESIGNATION',
                      'Role Category',
                      'Sub-Role Category'
                    ].map((field, index) => (
                      <div
                        key={index}
                        className="w-full rounded-md bg-gray-500 text-center"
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
        </div>
      </>
    );
  }
);

// Set display name for the component
BadgePreviewStatic.displayName = 'BadgePreviewStatic';

export default BadgePreviewStatic;
