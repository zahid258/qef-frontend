'use client';
import { Trash2, X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import React from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import { formatDate } from '@/utils/formateDate';
import { useTournament } from '@/context/TournamentContext';
import { useDeleteSupervisor } from '@/react-query/hooks/supervisor/useDeleteSupervisor';

interface SupervisorDetailsProps {
  supervisor: any;
  onClose: () => void;
}

const SupervisorDetails = ({ supervisor, onClose }: SupervisorDetailsProps) => {
  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const { tournamentId } = useTournament();

  const { mutateAsync: deleteSupervisor } = useDeleteSupervisor({
    token
  });

  const handleDeleteSupervisor = async () => {
    try {
      await deleteSupervisor({
        supervisorId: Number(supervisor.user_id),
        tournamentId: Number(tournamentId)
      });
      toast.success('Supervisor deleted successfully.');
    } catch (error: any) {
      toast.error(error?.message);
    } finally {
      onClose();
    }
  };

  return (
    <div className="h-[92vh]">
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
                  onClick={handleDeleteSupervisor}
                />
              </div>
            )}
          </div>
          <div className="mt-2 text-gray-700">
            <p className="text-sm">
              <span className="text-sm">Full Name: </span>
              {supervisor.name}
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

        {/* Assigned Role Categories Section */}
        <div className="rounded-lg bg-gray-100 p-4">
          <h3 className="text-xs text-gray-600">ASSIGNED ROLE CATEGORIES</h3>
          <div className="mt-4">
            {supervisor?.role_categories?.length > 0 ? (
              supervisor.role_categories.map(
                (role: any, index: React.Key | null | undefined) => (
                  <div
                    key={index}
                    className="mb-4 rounded-lg border border-gray-300 bg-white p-3"
                  >
                    {/* Role Category Details */}
                    <div className="mb-2 flex items-center justify-between">
                      <h4 className="text-sm font-semibold text-gray-700">
                        {role.name}
                      </h4>
                      <p className="text-sm text-gray-500">
                        Sub-Role Count: {role.sub_role_categories?.length || 0}
                      </p>
                    </div>

                    {/* Sub-Role Categories */}
                    <div className="ml-4">
                      {role.sub_role_categories?.length > 0 ? (
                        <ul className="list-disc text-sm text-gray-700">
                          {role.sub_role_categories.map(
                            (subRole: any, subIndex: React.Key) => (
                              <li key={subIndex} className="mb-1">
                                <span className="font-semibold">
                                  {subRole.name}
                                </span>{' '}
                                (Max Individuals: {subRole.max_users || 'N/A'})
                              </li>
                            )
                          )}
                        </ul>
                      ) : (
                        <p className="text-sm text-gray-500">
                          No sub-role categories.
                        </p>
                      )}
                    </div>
                  </div>
                )
              )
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

export default SupervisorDetails;
