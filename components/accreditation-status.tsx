'use client';
import { X } from 'lucide-react';
import { useState } from 'react';

const AccreditationStatus = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleModalClose = () => setIsModalOpen(false);
  const handleModalOpen = () => setIsModalOpen(true);

  return (
    <div className="p-5 md:w-1/3">
      {/* Header */}
      <div className="mb-7 flex items-center justify-between">
        <h2 className="pt-2 text-lg text-black">Registration Status</h2>
        <button className="focus:outline-none">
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
          <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
            Accepted
          </span>
        </div>

        {/* Notes Section */}
        <p className="mb-2 text-sm font-medium text-gray-700">Notes</p>
        <p className="mb-4 text-sm text-gray-500">
          In neque commodo adipiscing morbi lacus vel. Semper rhoncus vel ante
          dignissim nisl sed gravida.
        </p>
      </div>

      {/* Badge Preview Section */}
      <div className="mt-4 rounded-md bg-white p-3 shadow-md">
        <p className="mb-2 text-xs font-medium uppercase text-gray-500">
          Badge Preview
        </p>
        <div className="flex flex-col items-center rounded-lg bg-gray-900 p-6">
          <div className="mb-4 flex space-x-2">
            <span className="rounded-full bg-gray-500 px-3 py-1 text-xs text-white">
              SER
            </span>
            <span className="rounded-full bg-gray-500 px-3 py-1 text-xs text-white">
              IT
            </span>
            <span className="rounded-full bg-green-600 px-3 py-1 text-xs text-white">
              CR
            </span>
          </div>
          {/* <img
            src="/path-to-image.jpg"
            alt="Adrien Fortier"
            className="mb-4 w-28 h-28 rounded-full object-cover"
          /> */}
          <p className="text-xs text-gray-400">
            ID: 0123456789 &nbsp; | &nbsp; BADGE #8
          </p>
          <h3 className="mt-4 text-lg font-semibold text-white">
            ADRIEN FORTIER
          </h3>
          <p className="text-sm text-white">Novalabs</p>
          <p className="mt-1 text-xs text-white">Senior IT Technician</p>
          <p className="text-xs text-white">IT Support</p>
          <p className="text-xs text-white">Novalabs</p>
        </div>
      </div>
    </div>
  );
};

export default AccreditationStatus;
