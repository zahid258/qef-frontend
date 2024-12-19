'use client';
import { Edit3, Trash2, X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import { IAdminUser } from '@/interface/admin/getAllAdmins';
import { useDeleteAdminUser } from '@/react-query/hooks/admin/useDeleteAdmin';
import { formatDate } from '@/utils/formateDate';

interface AdminDetailsProps {
  admin: IAdminUser;
  onClose: () => void;
  onEditClick: () => void;
}

const AdminDetails = ({ admin, onClose, onEditClick }: AdminDetailsProps) => {
  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const {
    mutate: deleteUser,
    isError: deleteError,
    isSuccess: deleteSuccess
  } = useDeleteAdminUser();

  const handleDeleteAdmin = () => {
    deleteUser({ token, userId: admin.user_id });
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
    <div className="h-[92vh]">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl text-gray-800">Admin Details</h2>
        <button className="focus:outline-none" onClick={onClose}>
          <X className="text-gray-600" />
        </button>
      </div>

      <div className="h-full w-full rounded-xl bg-white p-3">
        <div className="mb-4 rounded-lg bg-gray-100 p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs text-gray-600">PERSONAL INFORMATION</h3>
            {admin.status != 'invited' && (
              <div className="flex gap-2">
                <Edit3
                  className="size-4 cursor-pointer text-gray-500"
                  onClick={onEditClick}
                />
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
          <div className="mt-4">
            {admin.roleCategories.length > 0 ? (
              admin.roleCategories.map((role, index) => (
                <div
                  key={index}
                  className="mb-4 rounded-lg border border-gray-300 bg-white p-3"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-gray-700">
                      {role.name}
                    </h4>
                    <p className="text-sm text-gray-500">
                      Sub-Role Count: {role.subRoleCount || 0}
                    </p>
                  </div>

                  <div className="ml-4">
                    {role.subRoleCount > 0 ? (
                      <ul className="list-disc text-sm text-gray-700">
                        <li className="mb-1">
                          <span className="font-semibold">{role.name}</span>
                        </li>
                      </ul>
                    ) : (
                      <p className="text-sm text-gray-500">
                        No sub-role categories.
                      </p>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500">
                No assigned role categories.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDetails;
