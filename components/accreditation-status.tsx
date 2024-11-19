'use client';
import { X } from 'lucide-react';
import { useState } from 'react';
import { badgeDimensions, BadgeSize } from './badge-preview';
import BadgePreviewStatic from './badge-preview-static';

interface AccreditationStatusProps {
  onClose: () => void;
  activeTab: string;
}

const AccreditationStatus: React.FC<AccreditationStatusProps> = ({
  onClose,
  activeTab
}) => {
  const [previewImage, setPreviewImage] = useState<string | null>(
    '/images.jpg'
  );
  const selectedSize: BadgeSize = 'A4';
  const isEditing = false;

  const status: 'Accepted' | 'Pending' | 'Rejected' | 'Printed' | 'Collected' =
    'Accepted' as 'Accepted' | 'Pending' | 'Rejected' | 'Printed' | 'Collected';
  const notes =
    'Your registration has been approved. Please proceed to collect your badge at the registration counter during office hours (9 AM - 5 PM).';

  return (
    <div className=" w-full max-w-[450px] ">
      {/* Header */}
      <div className="mb-3 flex items-center justify-between">
        <h2 className="pt-2 text-lg text-black">Registration Status</h2>
        <button onClick={onClose} className="focus:outline-none">
          <X className="text-gray-500" />
        </button>
      </div>

      {/* Status Section */}
      <div className="rounded-md bg-white p-3 shadow-md">
        <p className="mb-2 text-xs font-medium uppercase text-gray-500">
          Registration Status
        </p>
        <div className="mb-4 flex items-center">
          <span className="mr-3 text-sm font-medium text-gray-700">
            Registration Status
          </span>
          <span
            className={`inline-block rounded-xl px-3 py-1 text-sm font-medium ${
              activeTab === 'Accepted' ||
              activeTab === 'Collected' ||
              activeTab === 'Printed'
                ? 'bg-green-100 text-green-700'
                : activeTab === 'Pending'
                ? 'border border-[#A67712] bg-lightYellow text-gold'
                : 'bg-red-100 text-red-700'
            }`}
          >
            {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
          </span>
        </div>

        {/* Notes Section */}
        <p className="mb-2 text-sm font-medium text-gray-700">Notes</p>
        <p className="mb-4 text-sm text-gray-500">{notes}</p>
      </div>

      {/* Badge Preview Section */}
      {status === 'Accepted' && (
        <div className="relative mt-4  rounded-md bg-white shadow-md">
          <div className="mt-4 rounded-md p-3 text-white shadow-md">
            <p className="mb-2 text-xs font-medium uppercase text-gray-500">
              Badge Preview
            </p>
            <div className="h-full bg-black">
              <BadgePreviewStatic
                previewImage={previewImage}
                isEditing={isEditing}
                selectedSize={'A5'}
                badgeDimensions={badgeDimensions}
                hideTitle={true}
                accreditionPortal={true}
              />
            </div>
          </div>
        </div>
      )}

      {status === 'Pending' && (
        <div className="relative mt-4 h-[65%] rounded-md bg-white p-3 shadow-md">
          {/* Title at the top left */}
          <p className="absolute left-3 top-3 text-xs font-medium uppercase text-gray-500">
            Badge Preview
          </p>

          {/* Centered content */}
          <div className="flex h-full items-center justify-center">
            <p className="text-sm text-gray-500">
              Badge preview is not available as your registration is currently
              pending.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccreditationStatus;
