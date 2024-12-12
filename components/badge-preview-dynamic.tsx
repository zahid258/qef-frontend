import { forwardRef } from 'react';
import { getTextColor } from '@/utils/access-zone-Text-color';
import { BadgeSize } from './pages/badge-configuration/badge-preview';

interface BadgePreviewDynamicProps {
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
  userDetails: any;
}

const BadgePreviewDynamic = forwardRef<
  HTMLDivElement,
  BadgePreviewDynamicProps
>(
  (
    {
      previewImage,
      isEditing,
      selectedSize,
      hideTitle,
      accreditionPortal,
      userDetails
    },
    ref
  ) => {
    return (
      <div className="flex h-full w-full flex-col gap-8 overflow-hidden">
        <div className="flex w-full items-center justify-start bg-black px-4 py-2">
          <span className="text-lg font-normal text-white">Badge Preview</span>
        </div>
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
                backgroundColor: accreditionPortal ? '#374151' : 'transparent',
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
                      {userDetails?.accessZones?.length > 0 &&
                        userDetails?.accessZones.map((item: any) => (
                          <button
                            key={item?.zone_id}
                            className="rounded-xl px-8  py-2 uppercase text-white"
                            style={{
                              backgroundColor: item?.access_zone_color
                            }}
                          >
                            {item?.name}
                          </button>
                        ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-1">
                      {userDetails?.accessZones?.map((zone: any, index: any) => (
                        <div
                          key={index}
                          className="flex min-w-[100px] items-center justify-center rounded-md bg-gray-500 p-1 text-xs"
                          style={{
                             color: getTextColor(zone.access_zone_color || "#ffffff"),
                             backgroundColor:zone.access_zone_color || "#ffffff" ,
                            fontSize:
                              selectedSize === 'A7' ? '0.6rem' : '0.75rem',
                            padding: selectedSize === 'A7' ? '4px' : '8px'
                          }}
                        >
                          { zone?.abbrivation || zone.name }
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-col items-center text-black">
                    {userDetails.profileImage ? (
                      <img
                        src={userDetails.profileImage}
                        alt="Profile"
                        style={{
                          height: '160px',
                          width: '160px',
                          borderRadius: '8px'
                        }}
                      />
                    ) : (
                      <div
                        className="relative mb-1 flex items-center justify-center rounded-md bg-gray-500 text-black"
                        style={{
                          height: '160px',
                          width: '160px'
                        }}
                      >
                        <span>Uploaded Image</span>
                      </div>
                    )}

                    <span className="flex">
                      <p
                        className="text-xs text-gray-500 "
                        style={{ fontSize: '0.75rem' }}
                      >
                        {userDetails.regNumber || "ID: 000000"}
                      </p>
                      <p
                        className="ml-1 text-xs text-gray-500"
                        style={{ fontSize: '0.75rem' }}
                      >
                        {userDetails.regNumber ? "" : "Badege #00000"}
                      </p>
                    </span>
                  </div>
                </div>
                <div
                  className={`mt-4 flex  w-full max-w-[80%] ${
                    accreditionPortal ? 'mx-auto' : ''
                  }   flex-col items-start space-y-1 px-4 text-black`}
                >
                  {userDetails?.name && (
                    <div
                      className={`w-full rounded-md text-center ${
                        accreditionPortal
                          ? 'bg-transparent text-white'
                          : 'bg-gray-500 text-black'
                      }`}
                      // style={{
                      //   padding: selectedSize === 'A7' ? '4px' : '8px',
                      //   fontSize: selectedSize === 'A7' ? '0.8rem' : '1rem'
                      // }}
                    >
                      <p className="!text-2xl text-sm font-bold">
                        {userDetails?.name}
                      </p>
                    </div>
                  )}
                  {userDetails?.designation && (
                    <div
                      className={`w-full rounded-md text-center ${
                        accreditionPortal
                          ? 'bg-transparent text-white'
                          : 'bg-gray-500 text-black'
                      }`}
                      style={{
                        padding: '4px',
                        fontSize: '0.8rem'
                      }}
                    >
                      <p className="text-sm font-bold">
                        {userDetails?.designation}
                      </p>
                    </div>
                  )}
                  {userDetails?.roleCategory && (
                    <div
                      className={`w-full rounded-md text-center ${
                        accreditionPortal
                          ? 'bg-transparent text-white'
                          : 'bg-gray-500 text-black'
                      }`}
                      style={{
                        padding: '4px',
                        fontSize: '0.8rem'
                      }}
                    >
                      <p className="text-sm font-bold">
                        {userDetails?.roleCategory}
                      </p>
                    </div>
                  )}
                  {userDetails?.subRoleCategory && (
                    <div
                      className={`w-full rounded-md text-center ${
                        accreditionPortal
                          ? 'bg-transparent text-white'
                          : 'bg-gray-500 text-black'
                      }`}
                      style={{
                        padding: '4px',
                        fontSize: '0.8rem'
                      }}
                    >
                      <p className="text-sm font-bold">
                        {userDetails?.subRoleCategory}
                      </p>
                    </div>
                  )}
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
    );
  }
);

BadgePreviewDynamic.displayName = 'BadgePreviewDynamic';

export default BadgePreviewDynamic;
