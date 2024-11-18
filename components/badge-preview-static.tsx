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
  hideTitle?: boolean;
  accreditionPortal?: boolean;
}

const BadgePreviewStatic = forwardRef<HTMLDivElement, BadgePreviewStaticProps>(
  (
    {
      previewImage,
      isEditing,
      selectedSize,
      hide,
      onPrint,
      hideTitle,
      accreditionPortal
    },
    ref
  ) => {
    const btn = [
      {
        text: 'Ser', // Button text
        color: 'bg-blue-200 text-white',
        onClick: () => console.log('Ser button clicked') // onClick handler
      },
      {
        text: 'It',
        color: 'bg-[#3EAA9C] text-white',
        onClick: () => console.log('It button clicked')
      },
      {
        text: 'Cr',
        color: 'bg-green-300 text-black',
        onClick: () => console.log('Cr button clicked')
      }
    ];

    return (
      <>
        <div className="flex h-full w-full flex-col gap-8 overflow-hidden">
          {!hideTitle && (
            <div className="flex w-full items-center justify-start bg-black px-4 py-2">
              <span className="text-lg font-semibold text-white">
                Badge Preview
              </span>
            </div>
          )}
          <div
            ref={ref}
            className={`relative flex ${
              !hideTitle ? 'h-[580.474px]' : 'h-[535px]'
            } w-full ${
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
                className=" flex flex-col  items-start justify-center"
                style={{
                  backgroundImage: accreditionPortal
                    ? 'none'
                    : `url(${previewImage})`,
                  backgroundColor: accreditionPortal
                    ? '#374151'
                    : 'transparent',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  width: '100%',
                  height: '100%'
                }}
              >
                {/* Overlay Access Zones and Badge Information */}
                <div className=" absolute  left-0 w-full max-w-[500px] flex-row">
                  <div className="flex items-start  space-x-1 px-4 text-black">
                    {accreditionPortal ? (
                      <div className="grid grid-cols-2 gap-1">
                        {btn.map((item: any, index: number) => (
                          <button
                            key={index}
                            className={`${item.color} rounded-xl px-8  py-2 uppercase`}
                          >
                            {item.text}
                          </button>
                        ))}
                      </div>
                    ) : (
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
                    )}

                    <div className="flex flex-col items-center text-black">
                      <div
                        className="relative mx-auto  mb-1 flex items-center justify-center  rounded-md border bg-gray-500 text-black"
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
                  <div
                    className={`mt-4 flex  w-full max-w-[80%] ${
                      accreditionPortal ? 'mx-auto' : ''
                    }   flex-col items-start space-y-1 px-4 text-black`}
                  >
                    {(accreditionPortal
                      ? [
                          'ADRIEN FORTIER',
                          'Novalabs',
                          'senior it technician',
                          'it support',
                          'nova labs'
                        ]
                      : [
                          'FULL NAME',
                          'AFFILIATION',
                          'DESIGNATION',
                          'Role Category',
                          'Sub-Role Category'
                        ]
                    ).map((field, index) => (
                      <div
                        key={index}
                        className={`w-full rounded-md text-center ${
                          accreditionPortal
                            ? 'bg-transparent text-white'
                            : 'bg-gray-500 text-black'
                        }`}
                        style={{
                          padding: selectedSize === 'A7' ? '4px' : '8px',
                          fontSize: selectedSize === 'A7' ? '0.8rem' : '1rem'
                        }}
                      >
                        <p
                          className={`text-sm font-bold ${
                            accreditionPortal && index === 0 && ' !text-2xl'
                          } `}
                        >
                          {field}
                        </p>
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
          </div>
        </div>
      </>
    );
  }
);

BadgePreviewStatic.displayName = 'BadgePreviewStatic';

export default BadgePreviewStatic;
