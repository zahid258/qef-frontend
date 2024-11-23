/* eslint-disable max-lines */
'use client';
import { Plus, X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import { IAdminUser } from '@/interface/admin/getAllAdmins';
import { useEditAdminUser } from '@/react-query/hooks/admin/useEditAdminDetails';
import { useGetRoleCategories } from '@/react-query/hooks/roleCategories/useAllRoleCategories';
import { useTournament } from '@/context/TournamentContext';
import SaveChangesModal from '../modal/save-changes-modal';
import ButtonLoader from '../loaders/ButtonLoader';
import DiscardChangesModal from '../modal/discard-changes-modal';

interface EditAdminFormProps {
  onClose: () => void;
  admin: IAdminUser;
}

const EditAdminForm = ({ onClose, admin }: EditAdminFormProps) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [assignedCategories, setAssignedCategories] = useState<
    { id: number; name: string }[]
  >([]);
  const [isSaveModalOpen, setSaveModalOpen] = useState(false);
  const [isDiscardModalOpen, setDiscardModalOpen] = useState(false);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const { tournamentId } = useTournament();

  const {
    mutate: editAdminUserDetails,
    isPending,
    isError,
    isSuccess
  } = useEditAdminUser({ token });

  const { data: roleCategories } = useGetRoleCategories({
    token,
    tournamentId: String(tournamentId)
  });

  const handleSave = () => {
    if (!email.trim()) {
      toast.error('Email is required');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    if (admin.user_id) {
      const categoryIds = assignedCategories.map((category) => category.id);

      editAdminUserDetails({
        userId: admin.user_id,
        firstName: fullName.split(' ')[0],
        lastName: fullName.split(' ')[1] || '',
        email,
        roleCategoryIds: categoryIds
      });

      setSaveModalOpen(false);
    } else {
      toast.error('User ID is required.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveModalOpen(true);
  };

  const handleDiscard = () => {
    setDiscardModalOpen(true);
  };

  useEffect(() => {
    if (admin) {
      setFullName(`${admin.first_name} ${admin.last_name}`);
      setEmail(admin.email);
      setAssignedCategories(
        admin.roleCategories.map((category) => ({
          id: category.id,
          name: category.name
        }))
      );
    }
  }, [admin]);

  useEffect(() => {
    if (isError) {
      toast.error('Failed to update user details');
    }

    if (isSuccess) {
      toast.success('User profile updated successfully');
      onClose();
    }
  }, [isError, isSuccess, onClose]);

  const assignCategory = (id: number) => {
    const categoryToAdd = roleCategories?.data?.find(
      (category) => category.role_category_id === id
    );

    if (categoryToAdd) {
      setAssignedCategories((prev) => [
        ...prev,
        { id: categoryToAdd.role_category_id, name: categoryToAdd.eng_name }
      ]);
    }
  };

  const removeCategory = (id: number) => {
    setAssignedCategories((prev) =>
      prev.filter((category) => category.id !== id)
    );
  };
  const handleDiscardField = () => {
    setFullName(`${admin.first_name} ${admin.last_name}`);
    setEmail(admin.email);
    setAssignedCategories(
      admin.roleCategories.map((category) => ({
        id: category.id,
        name: category.name
      }))
    );
    setDiscardModalOpen(false);
  };

  return (
    <div className="p-5 md:w-2/5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-normal text-black">Edit Admin Details</h2>
        <button className="focus:outline-none" onClick={onClose}>
          <X className="text-black" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Full Name
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Full Name"
            className="mt-1 block w-full rounded-md border-gray-300 bg-white p-2 text-black shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            className="mt-1 block w-full rounded-md border-gray-300 bg-white p-2 text-black shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Assigned Role Categories
          </label>
          <div className="relative mt-2 flex w-full items-center gap-2 rounded-md border border-gray-300 bg-white p-2">
            <div className="flex flex-grow flex-wrap gap-2">
              {assignedCategories.map((category) => (
                <div
                  key={category.id}
                  className="flex items-center space-x-2 rounded-full bg-gray-200 px-3 py-1 text-sm font-medium text-gray-700"
                >
                  <span>{category.name}</span>
                  <button
                    type="button"
                    onClick={() => removeCategory(category.id)}
                    className="focus:outline-none"
                  >
                    <X className="h-4 w-4 text-gray-500" />
                  </button>
                </div>
              ))}

              {roleCategories?.data?.map((category) => {
                const isAssigned = assignedCategories.some(
                  (assigned) => assigned.id === category.role_category_id
                );

                return (
                  !isAssigned && (
                    <div
                      key={category.role_category_id}
                      className="flex cursor-pointer items-center space-x-2 rounded-full border border-gray-300 bg-white px-3 py-1 text-sm font-medium text-gray-700"
                      onClick={() => assignCategory(category.role_category_id)}
                    >
                      <span>{category.eng_name}</span>
                      <button type="button" className="focus:outline-none">
                        <Plus className="h-4 w-4 text-gray-500" />
                      </button>
                    </div>
                  )
                );
              })}
            </div>

            {/* <button
              type="button"
              className="text-gray-500 focus:outline-none"
              onClick={() => {
                // TODO: Open modal to select categories
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button> */}
          </div>
        </div>

        <div className="flex items-center justify-end space-x-5">
          <button
            type="button"
            className="rounded-md bg-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-400"
            onClick={handleDiscard}
            disabled={isPending}
          >
            Discard
          </button>
          <button
            type="submit"
            className="bg-red-600 hover:bg-red-700 rounded-md px-4 py-2 text-white"
            disabled={isPending}
          >
            {isPending ? <ButtonLoader /> : 'Save'}
          </button>
        </div>
      </form>

      {/* Save Changes Modal */}
      <SaveChangesModal
        isModalOpen={isSaveModalOpen}
        closeModal={() => setSaveModalOpen(false)}
        handleSave={handleSave}
        entityName="Admin"
      />

      {/* Discard Changes Modal */}
      <DiscardChangesModal
        handleDiscard={handleDiscardField}
        isModalOpen={isDiscardModalOpen}
        closeModal={() => setDiscardModalOpen(false)}
        entityName="Admin"
      />
    </div>
  );
};

export default EditAdminForm;
