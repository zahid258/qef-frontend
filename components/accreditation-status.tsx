'use client';
import { X } from 'lucide-react';
import React from 'react';
import BadgePreview from './Badge/BadgePreview';
import BadgePreviewWrapper from './Badge/BadgePreviewWrapper';

interface AccreditationStatusProps {
  onClose: () => void;
  activeTab: string;
  userDetails: any;
  tournamentId: string | undefined;
}

const AccreditationStatus: React.FC<AccreditationStatusProps> = ({
  onClose,
  activeTab,
  userDetails,
  tournamentId
}) => {
  const notes =
    'Your registration has been approved. Please proceed to collect your badge at the registration counter during office hours (9 AM - 5 PM).';

  return (
    <div>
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

          {userDetails?.status && (
            <span
              className={`inline-block rounded-xl px-3 py-1 text-sm font-medium ${
                userDetails?.status?.toLowerCase() === 'approved' ||
                userDetails?.status?.toLowerCase() === 'Collected' ||
                userDetails?.status?.toLowerCase() === 'printed'
                  ? 'bg-green-100 text-green-700'
                  : userDetails?.status?.toLowerCase() === 'pending'
                  ? 'border border-[#A67712] bg-lightYellow text-gold'
                  : 'bg-red-400 text-red-700'
              }`}
            >
              {userDetails?.printCount > 0 &&
              (activeTab == 'Printed' || activeTab == 'Collected')
                ? activeTab
                : userDetails?.status?.charAt(0)?.toUpperCase() +
                  userDetails?.status?.slice(1)}
            </span>
          )}
        </div>

        {/* Notes Section */}
        <p className="mb-2 text-sm font-medium text-gray-700">Notes</p>
        <p className="mb-4 text-sm text-gray-500">
          {userDetails?.status?.toLowerCase() === 'rejected'
            ? userDetails?.rejectedReasons
            : userDetails?.status?.toLowerCase() === 'pending'
            ? 'Your status is currently pending'
            : notes || 'No notes available'}
        </p>
      </div>

      {/* Badge Preview Section */}
      {((userDetails?.printCount > 0 &&
        (activeTab == 'Collected' || activeTab == 'Printed')) ||
        userDetails?.status?.toLowerCase() === 'approved') && (
        <div className="relative mt-4  rounded-lg  bg-white shadow-md">
          <div className="mt-4 rounded-md p-3 text-white shadow-md">
            <p className="mb-2 text-xs font-medium uppercase text-gray-500">
              Badge Preview
            </p>
            <BadgePreviewWrapper height="calc(100vh - 16rem)" paperSize="A4">
              <BadgePreview
                bgImage={userDetails?.badge?.logo}
                paperSize="A4"
                user={userDetails}
                printRef={undefined}
                tournamentId={tournamentId}
              />
            </BadgePreviewWrapper>
          </div>
        </div>
      )}

      {userDetails?.status?.toLowerCase() === 'pending' && (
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
