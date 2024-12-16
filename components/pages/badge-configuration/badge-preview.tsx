import { IUser } from '@/interface/role-categories/getRoleCategories';
import { getTextColor } from '@/utils/access-zone-Text-color';
import Image from 'next/image';
import { forwardRef } from 'react';

export type BadgeSize = 'A4' | 'A5' | 'A6' | 'A7';

export const badgeDimensions: Record<
  BadgeSize,
  { widthPercentage: number; heightPercentage: number }
> = {
  A4: { widthPercentage: 100, heightPercentage: 100 },
  A5: { widthPercentage: 100, heightPercentage: 100 },
  A6: { widthPercentage: 100, heightPercentage: 100 },
  A7: { widthPercentage: 100, heightPercentage: 100 }
};

interface BadgePreviewProps {
  previewImage: string | null;
  isEditing: boolean;
  selectedSize: BadgeSize;
  badgeDimensions: Record<
    BadgeSize,
    { widthPercentage: number; heightPercentage: number }
  >;
  hide?: boolean;
  onPrint?: () => void;
  user: IUser;
  accreditation?: boolean;
}

const BadgePreview = forwardRef<HTMLDivElement, BadgePreviewProps>(
  (
    {
      previewImage,
      isEditing,
      selectedSize,
      hide,
      user,
      accreditation = false
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={`relative flex h-full w-full ${
          selectedSize == 'A4'
            ? 'scale-100'
            : selectedSize == 'A5'
            ? 'scale-95'
            : selectedSize == 'A6'
            ? 'scale-75'
            : selectedSize == 'A7'
            ? 'scale-50'
            : null
        }  mx-auto flex-col items-center justify-center rounded-lg ${
          isEditing ? 'bg-maroon' : 'bg-black'
        } text-white`}
      >
        {previewImage || isEditing ? (
          <div
            className="relative flex flex-col items-start justify-center rounded-xl"
            style={{
              backgroundImage: `url(${previewImage})`,
              backgroundSize: hide ? '200% 100%' : 'cover',
              backgroundPosition: hide ? 'left' : 'center',
              width: '100%',
              height: '100%'
            }}
          >
            {/* Overlay Access Zones and Badge Information */}
            <div
              className={`w-full max-w-[500px] ${
                accreditation
                  ? 'absolute left-1/2 flex -translate-x-1/2 transform flex-col items-center justify-center'
                  : 'absolute left-0 flex-row'
              }`}
            >
              <div className="flex w-full max-w-[80%] items-start justify-between space-x-2 px-4 text-black">
                {user?.accessZones?.some((zone) => zone.name === 'Infinity') ? (
                  <div
                    className="flex h-[200px] w-[60%] items-center justify-center rounded-md bg-gray-500 p-2 text-xs"
                    style={{
                      fontSize: selectedSize === 'A7' ? '0.6rem' : '0.75rem',
                      padding: selectedSize === 'A7' ? '4px' : '8px'
                    }}
                  >
                    <Image
                      src="/infinity.svg"
                      alt="infinity"
                      width={56}
                      height={56}
                      className="h-14 w-14 brightness-0 invert"
                    />
                  </div>
                ) : (
                  <div className="grid w-full grid-cols-2 gap-2">
                    {user?.accessZones?.map((zone, index) => (
                      <div
                        key={index}
                        className="relative flex w-full items-center justify-center overflow-hidden rounded-md p-2 text-xs"
                        style={{
                          color: getTextColor(
                            zone.access_zone_color || '#ffffff'
                          ),
                          backgroundColor: zone.icon
                            ? 'transparent'
                            : zone.access_zone_color,
                          fontSize:
                            selectedSize === 'A7' ? '0.6rem' : '0.75rem',
                          padding: selectedSize === 'A7' ? '4px' : '8px'
                        }}
                      >
                        {zone.icon ? (
                          <>
                            <div
                              className="absolute inset-0"
                              style={{
                                backgroundImage: `url(${zone.icon})`,
                                backgroundSize: 'contain',
                                backgroundPosition: 'contain'
                              }}
                            />
                            <span className="relative z-10 rounded px-1">
                              <span
                                className="absolute inset-0 rounded"
                                style={{
                                  backgroundColor:
                                    getTextColor(
                                      String(
                                        zone.access_zone_color || '#FFFFFF'
                                      )
                                    ) === '#FFFFFF'
                                      ? 'rgba(0, 0, 0, 0.4)'
                                      : 'rgba(255, 255, 255, 0.4)'
                                }}
                              />
                              <span className="relative">
                                {zone.abbreviation}
                              </span>
                            </span>
                          </>
                        ) : (
                          <>
                            <div
                              className="absolute inset-0"
                              style={{
                                backgroundColor: zone.access_zone_color
                              }}
                            />
                            <span className="relative z-10">
                              {zone.abbreviation}
                            </span>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                )}
                <div className="flex flex-col items-center text-black">
                  {user.profileImage ? (
                    <Image
                      src={user.profileImage}
                      alt="Profile"
                      width={130}
                      height={180}
                      className="h-[180px] w-[130px] object-cover"
                      style={{
                        borderRadius: '8px',
                        minWidth: '130px',
                        minHeight: '180px',
                        maxWidth: '130px',
                        maxHeight: '180px'
                      }}
                    />
                  ) : (
                    <div
                      className="relative mb-1 flex items-center justify-center rounded-md bg-gray-500 text-center text-black"
                      style={{
                        height: '180px',
                        width: '130px'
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
                      {user.regNumber}
                    </p>
                    <p
                      className="ml-1 text-xs text-gray-500"
                      style={{ fontSize: '0.75rem' }}
                    />
                  </span>
                </div>
              </div>
              <div className="mt-4 flex w-full max-w-[80%] flex-col items-start space-y-2 px-4 text-black">
                {[
                  /* eslint-disable @typescript-eslint/no-unused-vars */
                  { label: 'FULL NAME', value: user.name },
                  { label: 'AFFILIATION', value: user.affiliation },
                  { label: 'DESIGNATION', value: user.designation },
                  { label: 'Role Category', value: user.roleCategory },
                  { label: 'Sub-Role Category', value: user.subRoleCategory }
                ].map(
                  (field, index) =>
                    field.value && (
                      <div
                        key={index}
                        className={`w-full rounded-md ${
                          accreditation
                            ? ' bg-none text-white'
                            : 'bg-gray-500 text-black'
                        }  text-center`}
                        style={{
                          padding: selectedSize === 'A7' ? '4px' : '8px',
                          fontSize: selectedSize === 'A7' ? '0.8rem' : '1rem'
                        }}
                      >
                        <p
                          className={`font-bold ${
                            accreditation &&
                            field.label === 'FULL NAME' &&
                            'text-3xl'
                          }`}
                        >
                          {field.value}
                        </p>
                      </div>
                    )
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
    );
  }
);

BadgePreview.displayName = 'BadgePreview';

export default BadgePreview;
