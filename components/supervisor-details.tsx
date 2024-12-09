'use client';
import { Trash2, X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import React, { useEffect } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import { IAdminUser } from '@/interface/admin/getAllAdmins';
import { useDeleteAdminUser } from '@/react-query/hooks/admin/useDeleteAdmin';
import { formatDate } from '@/utils/formateDate';

interface SupervisorDetailsProps {
  supervisor: IAdminUser;
  onClose: () => void;
}

const SupervisorDetails = ({ supervisor, onClose }: SupervisorDetailsProps) => {
  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const {
    mutate: deleteUser,
    isError: deleteError,
    isSuccess: deleteSuccess
  } = useDeleteAdminUser();

  const handleDeleteAdmin = () => {
    deleteUser({ token, userId: supervisor.user_id });
    onClose();
  };

  useEffect(() => {
    if (deleteError) {
      toast.error('Failed to delete admin.');
    }

    if (deleteSuccess) {
      toast.success('Delete admin successfully.');
    }
  }, [deleteError, deleteSuccess]);

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl text-gray-800">Supervisor Details</h2>
        <button className="focus:outline-none" onClick={onClose}>
          <X className="text-gray-600" />
        </button>
      </div>

      <div className="h-full  w-full rounded-xl  bg-white p-3">
        <div className="mb-4 rounded-lg bg-gray-100 p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs text-gray-600">PERSONAL INFORMATION</h3>
            {supervisor.status != 'invited' && (
              <div className="flex gap-2">
                <Trash2
                  className="size-4 cursor-pointer text-gray-500"
                  onClick={handleDeleteAdmin}
                />
              </div>
            )}
          </div>
          <div className="mt-2 text-gray-700">
            <p className="text-sm">
              <span className="text-sm">Full Name: </span>
              {`${supervisor.first_name} ${supervisor.last_name}`}
            </p>
            <p className="text-sm">
              <span className="text-sm">Email Address: </span>
              {supervisor.email}
            </p>
            <p className="text-sm">
              <span className="text-sm">Created On: </span>
              {formatDate(supervisor.created_at)}
            </p>
            <p className="text-sm">
              <span className="text-sm">Status: </span>
              {supervisor.status}
            </p>
          </div>
        </div>

        <div className="rounded-lg bg-gray-100 p-4">
          <h3 className="text-xs text-gray-600">ASSIGNED ROLE CATEGORIES</h3>
          <div className="mt-2 grid grid-cols-2 gap-4">
            <div className="text-sm text-gray-700">Role Category</div>
            <div className="text-sm text-gray-700">Sub-Role Categories</div>
            {supervisor.roleCategories.map((role, index) => (
              <React.Fragment key={index}>
                <div className="text-sm text-gray-700">{role.name}</div>
                <div className="text-sm text-gray-700">{role.subRoleCount}</div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default SupervisorDetails;
