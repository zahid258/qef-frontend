'use client';
import { IAdminUser } from '@/interface/admin/getAllAdmins';
import { formatDate } from '@/utils/formateDate';
import { Edit3, Trash2, X } from 'lucide-react';
import React from 'react';

interface AdminDetailsProps {
  userId: number;
  onClose: () => void;
  onEditClick: () => void;
}

const admin: IAdminUser = {
  user_id: 1,
  first_name: 'John',
  last_name: 'Doe',
  email: 'john@example.com',
  created_at: '2024-09-02',
  status: 'Active',
  roleCategories: [{ name: 'Finance', subRoleCount: 2 }]
};

const AdminDetails = ({ userId, onClose, onEditClick }: AdminDetailsProps) => {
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
              {`${admin.first_name} ${admin.last_name}`}
            </p>
            <p className="text-sm">
              <span className="text-sm">Email Address: </span>
              {admin.email}
            </p>
            <p className="text-sm">
              <span className="text-sm">Created On: </span>
              {formatDate(admin.created_at)}
            </p>
            <p className="text-sm">
              <span className="text-sm">Status: </span>
              {admin.status}
            </p>
          </div>
        </div>

        <div className="rounded-lg bg-gray-100 p-4">
          <h3 className="text-xs text-gray-600">ASSIGNED ROLE CATEGORIES</h3>
          <div className="mt-2 grid grid-cols-2 gap-4">
            <div className="text-sm text-gray-700">Role Category</div>
            <div className="text-sm text-gray-700">Sub-Role Categories</div>
            {admin.roleCategories.map((role, index) => (
              <React.Fragment key={index}>
                <div className="text-sm text-gray-700">{role.name}</div>
                <div className="text-sm text-gray-700">{role.subRoleCount}</div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDetails;
