'use client';
import { X } from 'lucide-react';
import { useState } from 'react';
import { badgeDimensions, BadgeSize } from './badge-preview';
import BadgePreviewStatic from './badge-preview-static';

interface AccreditationStatusProps {
  onClose: () => void;
}

const AccreditationStatus: React.FC<AccreditationStatusProps> = ({
  onClose
}) => {
  const [previewImage, setPreviewImage] = useState<string | null>(
    '/images.jpg'
  );
  const selectedSize: BadgeSize = 'A4';
  const isEditing = false;

  const status: 'accepted' | 'pending' | 'rejected' = 'accepted' as
    | 'accepted'
    | 'pending'
    | 'rejected';
  const notes =
    'In neque commodo adipiscing morbi lacus vel. Semper rhoncus vel ante dignissim nisl sed gravida.';

  return (
    <div className="h-[85vh] w-[40%] max-w-[40%] p-5">
      {/* Header */}
      <div className="mb-7 flex items-center justify-between">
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
            className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${
              status === 'accepted'
                ? 'bg-green-100 text-green-700'
                : status === 'pending'
                ? 'bg-yellow-100 text-yellow-700'
                : 'bg-red-100 text-red-700'
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        </div>

        {/* Notes Section */}
        <p className="mb-2 text-sm font-medium text-gray-700">Notes</p>
        <p className="mb-4 text-sm text-gray-500">{notes}</p>
      </div>

      {/* Badge Preview Section */}
      {status === 'accepted' && (
        <div className="relative mt-4 h-[65%] rounded-md bg-white shadow-md">
          <div className="mt-4 rounded-md p-3 text-white shadow-md">
            <p className="mb-2 text-xs font-medium uppercase text-gray-500">
              Badge Preview
            </p>
            <div className="h-full bg-black">
              <BadgePreviewStatic
                previewImage={previewImage}
                isEditing={isEditing}
                selectedSize={'A6'}
                badgeDimensions={badgeDimensions}
                hideTitle={true}
              />
            </div>
          </div>
        </div>
      )}

      {status === 'pending' && (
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
