import { IUser } from '@/interface/role-categories/getRoleCategories';
import { forwardRef } from 'react';

export type BadgeSize = 'A4' | 'A5' | 'A6' | 'A7';

export const badgeDimensions: Record<
  BadgeSize,
  { widthPercentage: number; heightPercentage: number }
> = {
  A4: { widthPercentage: 100, heightPercentage: 70.65 },
  A5: { widthPercentage: 70.65, heightPercentage: 50 },
  A6: { widthPercentage: 50, heightPercentage: 40.225 },
  A7: { widthPercentage: 35.325, heightPercentage: 27 }
};

export interface BadgePreviewProps {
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
}

// Forward ref to BadgePreview component
const BadgePreview = forwardRef<HTMLDivElement, BadgePreviewProps>(
  (
    {
      previewImage,
      isEditing,
      selectedSize,
      badgeDimensions,
      hide,
      onPrint,
      user
    },
    ref
  ) => {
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
        {/* <div
          ref={ref}
          className={`flex h-full w-full flex-col items-center justify-center rounded-md ${
            isEditing ? 'bg-maroon' : 'bg-black'
          } text-white`}
        > */}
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
              <div className=" absolute left-0 w-full max-w-[500px] flex-row">
                <div className="flex items-start space-x-4 px-4 text-black">
                  <div className="grid grid-cols-2 gap-2">
                    {user?.accessZones?.map((zone, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-center rounded-md bg-gray-500 p-2 text-xs"
                        style={{
                          color: zone.access_zone_color,
                          fontSize:
                            selectedSize === 'A7' ? '0.6rem' : '0.75rem',
                          padding: selectedSize === 'A7' ? '4px' : '8px'
                        }}
                      >
                        {zone.name}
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
                <div className="mt-4 flex w-full max-w-[80%] flex-col items-start space-y-2 px-4 text-black">
                  {[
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
                          className="w-full rounded-md bg-gray-500 text-center"
                          style={{
                            padding: selectedSize === 'A7' ? '4px' : '8px',
                            fontSize: selectedSize === 'A7' ? '0.8rem' : '1rem'
                          }}
                        >
                          <p className="font-bold">{field.value}</p>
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
BadgePreview.displayName = 'BadgePreview';

export default BadgePreview;
