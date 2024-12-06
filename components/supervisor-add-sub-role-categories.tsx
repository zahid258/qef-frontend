/* eslint-disable max-lines */
'use client';
import { X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { SupervisorSubRoleText } from '@/constants/StaticText/supervisor';
import { useRegisterUser } from '@/react-query/hooks/form/useRegisterUser';
import { validateEmail } from '@/utils/validateEmail';
import ButtonLoader from './loaders/ButtonLoader';
import CloseSubRoleCategoryModal from './modal/close-sub-role-category-modal';
import DiscardChangesModal from './modal/discard-changes-modal';
import SaveChangesModal from './modal/save-changes-modal';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { Input } from './ui/input';

interface SupervisorAddSubRoleCategoriesProps {
  onClose: () => void;
  activeTournament: any;
  categoryDetails: any;
}

const SupervisorAddSubRoleCategories: React.FC<
  SupervisorAddSubRoleCategoriesProps
> = ({ onClose, categoryDetails }) => {
  const [userBox, setUserBox] = useState<any[]>([
    {
      id: Math.random().toString(),
      email: '',
      first_name: '',
      last_name: '',
      arb_first_name: '',
      arb_last_name: '',
      phone_number: '',
      occupation: '',
      national_id: '',
      affiliation: '',
      nationality: '',
      gender: '',
      roleCategoryId: '',
      subRoleCategoryId: '',
      profileImage: undefined,
      status: false,
      tournamentId: '',
      tournamentName: ''
    }
  ]);
  const [errors, setErrors] = useState<{
    [key: number]: { name?: string; last?: string; email?: string };
  }>({});
  const [selectedUsers, setSelectedUsers] = useState<number[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [discardChanges, setIsDiscardChanges] = useState(false);
  const [saveChanges, setIsSaveChanges] = useState(false);

  const {
    mutate: registerUser,
    isPending,
    isError: registrationError,
    isSuccess: registrationSuccess
  } = useRegisterUser();

  const MAX_USERS_BEFORE_MODAL = 3;

  const addUser = () => {
    if (userBox.length + 1 > MAX_USERS_BEFORE_MODAL) {
      setIsModalOpen(true);
    }

    if (userBox.length === 3) {
      return;
    }
    setUserBox((prev) => [
      ...prev,
      {
        id: Math.random().toString(),
        email: '',
        first_name: '',
        last_name: '',
        arb_first_name: '',
        arb_last_name: '',
        phone_number: '',
        occupation: '',
        national_id: '',
        affiliation: '',
        nationality: '',
        gender: '',
        roleCategoryId: '',
        subRoleCategoryId: '',
        profileImage: undefined,
        status: false,
        tournamentId: '',
        tournamentName: ''
      }
    ]);

    setErrors((prev) => ({
      ...prev,
      [userBox.length]: { name: '', email: '' }
    }));
  };

  const disableUser = () => {
    setUserBox((prev) =>
      prev.filter((_, index) => !selectedUsers.includes(index))
    );
    setErrors((prev) => {
      const updatedErrors = { ...prev };
      selectedUsers.forEach((index) => delete updatedErrors[index]);
      return updatedErrors;
    });
    setSelectedUsers([]);
  };

  const handleInputChange = (
    index: number,
    field: string,
    value: string | File
  ) => {
    setUserBox((prev) =>
      prev.map((user, i) => (i === index ? { ...user, [field]: value } : user))
    );
  };

  const handleSubmit = async () => {
    try {
      const registrationPromises = userBox.map((user) => {
        const registrationData = {
          email: user.email,
          first_name: user.firstName,
          last_name: user.lastName,
          phone_number: user.phoneNumber,
          occupation: user.designation,
          national_id: user.nationalId,
          profileImage: user.profileImage,
          roleCategoryId: categoryDetails.roleCategoryId,
          subRoleCategoryId: categoryDetails.subRoleCategoryId,
          status: false
        };
        return registerUser(registrationData);
      });
      await Promise.all(registrationPromises);

      handleDiscard();
    } catch (error) {
      console.error('Error during user registration:', error);
    }
  };

  const handleCancel = () => {
    onClose();
    setIsDiscardChanges(true);
  };

  const handleSave = () => {
    const newErrors: {
      [key: number]: { name?: string; last?: string; email?: string };
    } = {};
    let hasError = false;

    userBox.forEach((user, index) => {
      newErrors[index] = {};

      if (!user.firstName.trim()) {
        newErrors[index].name = 'First name is required';
        hasError = true;
      }

      if (!user.lastName.trim()) {
        newErrors[index].last = 'Last name is required';
        hasError = true;
      }

      if (!user.email.trim()) {
        newErrors[index].email = 'Email is required';
        hasError = true;
        return;
      }

      if (!validateEmail(user.email.trim())) {
        hasError = true;
      }
    });

    if (hasError) {
      setErrors(newErrors);
    } else {
      setIsSaveChanges(true);
    }
  };

  useEffect(() => {
    if (registrationSuccess) {
      toast.success('User registered successfully.');
    }

    if (registrationError) {
      toast.error('Failed registered users.');
    }
  }, [registrationSuccess, registrationError]);

  const toggleSelectUser = (index: number) => {
    setSelectedUsers((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const handleDiscard = () => {
    setUserBox([
      {
        id: Math.random().toString(),
        subRoleCategoryId: '',
        firstName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
        designation: '',
        nationalId: '',
        affiliation: '',
        nationality: '',
        profileImage:undefined
      }
    ]);
    setErrors({});
  };
  const isEmpty = !userBox.some(
    (user) => user.firstName || user.lastName || user.email
  );

  return (
    <>
      {/* Header */}
      <div className="mb-3 flex items-center justify-between">
        <h2 className="pt-2 text-lg text-black">
          {SupervisorSubRoleText.AddUserToSubRoleCategories}
        </h2>
        <button onClick={onClose} className="focus:outline-none">
          <X className="text-gray-500" />
        </button>
      </div>
      <div className="flex items-center justify-end gap-x-2 self-end">
        <Button
          className="bg-black50 text-white hover:bg-gray-300"
          disabled={selectedUsers.length === 0}
          onClick={disableUser}
        >
          - Disable
        </Button>
        <Button className="bg-maroon text-white" onClick={addUser}>
          + Add
        </Button>
      </div>

      <div className="flex h-auto w-full flex-col items-center justify-between gap-4 pt-4">
        {/* Dynamic User Boxes */}
        <div className="selectscroll flex max-h-screen w-full flex-col gap-y-4 overflow-y-auto py-4">
          {userBox.map((user, index) => {
            const selected = selectedUsers.includes(index);
            return (
              <div
                key={index}
                className=" relative w-full rounded-2xl border border-dashed border-black60 p-4"
              >
                <div className="absolute -top-3 flex items-center justify-center gap-x-2 rounded-xl bg-black60 px-2 py-1">
                  <Checkbox
                    checked={selected}
                    onClick={() => toggleSelectUser(index)}
                    className={`rounded-md border-2 border-white p-2 ${
                      selected && '!bg-gold'
                    }`}
                  />
                  <span className="text-white">User {index + 1}</span>
                </div>
                <div className="mt-4 flex flex-col gap-y-4">
                  <Input
                    label="First Name"
                    required
                    type="text"
                    placeholder="First Name"
                    className="text-gray-800"
                    value={user.firstName || ''}
                    onChange={(e) =>
                      handleInputChange(index, 'firstName', e.target.value)
                    }
                  />
                  {errors[index]?.name && (
                    <p className="text-red-500">{errors[index].name}</p>
                  )}

                  <Input
                    label="Last Name"
                    required
                    type="text"
                    placeholder="Last Name"
                    className="text-gray-800"
                    value={user.lastName}
                    onChange={(e) =>
                      handleInputChange(index, 'lastName', e.target.value)
                    }
                  />
                  {errors[index]?.name && (
                    <p className="text-red-500">{errors[index].last}</p>
                  )}

                  <Input
                    label="Email"
                    required
                    type="email"
                    placeholder="Email Address"
                    className="text-gray-800"
                    value={user.email || ''}
                    onChange={(e) =>
                      handleInputChange(
                        index,
                        'email',
                        e.target.value.toLowerCase()
                      )
                    }
                  />
                  {errors[index]?.email && (
                    <p className="text-red-500">{errors[index].email}</p>
                  )}
                  <div className="mt-4">
                    <label className="block text-sm font-semibold text-gray-700">
                      Upload Photo
                    </label>
                    <div className="flex items-center justify-center rounded-lg border-2 border-dashed p-4">
                      <div className="text-center">
                        <p className="text-gray-400">
                          Drag your .jpg or .png file here
                        </p>
                        <p className="text-red-500">
                          or{' '}
                          <a
                            className="cursor-pointer underline"
                            onClick={(e) => {
                              e.preventDefault();
                              document.getElementById('fileInput')?.click();
                            }}
                          >
                            click to upload
                          </a>
                          <input
                            type="file"
                            id="fileInput"
                            accept="image/*"
                            className="sr-only"
                            onChange={(e) => {
                              const file = e.target.files?.[index];

                              if (file) {
                                handleInputChange(index, 'profileImage', file);
                              }
                            }}
                          />
                        </p>
                      </div>
                    </div>

                    {/* Show file name if a file is selected */}
                    {userBox && (
                      <div className="mt-2 text-sm text-gray-600">
                        <p>File Selected: {user?.profileImage?.name}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex w-full items-center justify-end gap-x-2">
          <Button
            className="bg-black50 text-white hover:bg-gray-300"
            disabled={isEmpty}
            onClick={handleCancel}
          >
            Cancel
          </Button>
          <Button className="bg-maroon text-white" onClick={handleSave}>
            {isPending ? <ButtonLoader /> : 'Save'}
          </Button>
        </div>
      </div>

      {/*   Users to Sub- Role Category  */}
      {isModalOpen && (
        <CloseSubRoleCategoryModal
          isModalOpen={isModalOpen}
          closeModal={() => setIsModalOpen(false)}
        />
      )}
      {/* Discard Modal */}
      <DiscardChangesModal
        supervisor={true}
        entityName="User List ?"
        isModalOpen={discardChanges}
        closeModal={() => setIsDiscardChanges(false)}
        handleDiscard={handleDiscard}
      />

      <SaveChangesModal
        supervisor={true}
        entityName="User List ?"
        isModalOpen={saveChanges}
        closeModal={() => setIsSaveChanges(false)}
        handleSave={handleSubmit}
      />
    </>
  );
};

export default SupervisorAddSubRoleCategories;
