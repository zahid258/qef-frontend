'use client';
import { BanIcon, Edit, X } from 'lucide-react';
import { useState } from 'react';
import DisableSuperAdminModal from './modal/disable-super-admin-modal';

interface SuperAdminDetailsProps {
  onClose: () => void;
  onEditClick: () => void;
}

const RoleCategoryDetails = ({
  onClose,
  onEditClick
}: SuperAdminDetailsProps) => {
  const [isDisableModalOpen, setIsDisableModalOpen] = useState(false);

  const handleDisableClose = () => setIsDisableModalOpen(false);
  const handleDisableOpen = () => setIsDisableModalOpen(true);

  const handleConfirm = () => {
    console.log('On confirm click!!!');
  };

  return (
    <div className="p-5 md:w-1/3">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-normal text-black">Super Admin Details</h2>
        <button className="focus:outline-none" onClick={onClose}>
          <X className="text-black" />
        </button>
      </div>
      <div className="mt-10 w-full rounded-md bg-white p-5 shadow-lg">
        {/* General Information */}
        <div className="flex items-center justify-between">
          <p className="mb-2 text-sm font-semibold text-gray-500">
            GENERAL INFORMATION
          </p>
          <div>
            <button
              onClick={handleDisableOpen}
              type="button"
              className="ml-2 text-gray-500 hover:text-gray-800 focus:outline-none"
            >
              <BanIcon className="h-4 w-4" />
            </button>
            <button
              onClick={onEditClick} // Call the edit modal opening function
              type="button"
              className="ml-2 text-gray-500 hover:text-gray-800 focus:outline-none"
            >
              <Edit className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Full Name Field */}
        <div className="mb-4 flex w-full items-center">
          <label className="block w-24 text-sm font-medium text-gray-700">
            Full Name
          </label>
          <p className="w-full rounded-md bg-transparent px-2 py-1 text-gray-700">
            John Doe
          </p>
        </div>

        {/* Email Address Field */}
        <div className="mb-4 flex items-center">
          <label className="block w-24 text-sm font-medium text-gray-700">
            Email Address
          </label>
          <p className="w-full rounded-md bg-transparent px-2 py-1 text-gray-700">
            johndoe@example.com
          </p>
        </div>

        {/* Created On Field */}
        <div className="mb-4 flex items-center">
          <label className="block w-24 text-sm font-medium text-gray-700">
            Created On
          </label>
          <p className="text-gray-700">Sep 02, 2024</p>
        </div>

        {/* Status Field */}
        <div className="mb-4 flex items-center">
          <label className="block w-24 text-sm font-medium text-gray-700">
            Status
          </label>
          <p className="text-gray-700">Active</p>
        </div>
      </div>
      <DisableSuperAdminModal
        isModalOpen={isDisableModalOpen}
        closeModal={handleDisableClose}
        onConfirm={handleConfirm}
      />
    </div>
  );
};

export default RoleCategoryDetails;
