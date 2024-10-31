'use client';
import { CustomUser } from '@/auth.config';
import { Edit3, Trash2, X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import React, { useState } from 'react';

interface AdminDetailsProps {
  onClose: () => void;
}

const AdminDetails = ({ onClose }: AdminDetailsProps) => {
  const [fullName, setFullName] = useState('Tiffany Dibbert');
  const [email, setEmail] = useState('tiffany_dibbert@gmail.com');
  const [createdOn] = useState('Sep 02, 2024');
  const [status] = useState('Active');
  const [assignedRoles] = useState([
    { category: 'Restaurants', subCategories: 2 },
    { category: 'Tournament Catering', subCategories: 2 }
  ]);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  return (
    <div className="w-full rounded-lg px-3 pb-5 md:w-2/4">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl text-gray-800">Admin Details</h2>
        <button className="focus:outline-none" onClick={onClose}>
          <X className="text-gray-600" />
        </button>
      </div>

      <div className="h-full w-full rounded-lg bg-white p-3">
        <div className="mb-4 rounded-lg bg-gray-100 p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs text-gray-600">PERSONAL INFORMATION</h3>
            <div className="flex gap-2">
              <Edit3 className="size-4 cursor-pointer text-gray-500" />
              <Trash2 className="size-4 cursor-pointer text-gray-500" />
            </div>
          </div>
          <div className="mt-2 text-gray-700">
            <p className="text-sm">
              <span className="text-sm">Full Name: </span>
              {fullName}
            </p>
            <p className="text-sm">
              <span className="text-sm">Email Address: </span>
              {email}
            </p>
            <p className="text-sm">
              <span className="text-sm">Created On: </span>
              {createdOn}
            </p>
            <p className="text-sm">
              <span className="text-sm">Status: </span>
              {status}
            </p>
          </div>
        </div>

        <div className="rounded-lg bg-gray-100 p-4">
          <h3 className="text-xs text-gray-600">ASSIGNED ROLE CATEGORIES</h3>
          <div className="mt-2 grid grid-cols-2 gap-4">
            <div className="text-sm text-gray-700">Role Category</div>
            <div className="text-sm text-gray-700">Sub-Role Categories</div>
            {assignedRoles.map((role, index) => (
              <React.Fragment key={index}>
                <div className="text-sm text-gray-700">{role.category}</div>
                <div className="text-sm text-gray-700">
                  {role.subCategories}
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDetails;
