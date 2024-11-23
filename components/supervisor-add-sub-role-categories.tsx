'use client';
import { SupervisorSubRoleText } from '@/constants/StaticText/supervisor';
import { useGetFormFieldsForRoleCategory } from '@/react-query/hooks/form/useGetFormByRoleCategoryId';
import { useRegisterUser } from '@/react-query/hooks/form/useRegisterUser';
import { X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Button } from './ui/button';
import { Input } from './ui/input';
// import { Checkbox } from './ui/checkbox';
import ButtonLoader from './loaders/ButtonLoader';
import CloseSubRoleCategoryModal from './modal/close-sub-role-category-modal';

interface SupervisorAddSubRoleCategoriesProps {
  onClose: () => void;
  activeUser: any;
  addUsers: (users: any[]) => void;
  cancelUsers: (users: any[]) => void;
  categoryDetails: any;
}

const SupervisorAddSubRoleCategories: React.FC<
  SupervisorAddSubRoleCategoriesProps
> = ({ onClose, cancelUsers, activeUser, categoryDetails }) => {
  const [userBox, setUserBox] = useState<any[]>([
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
      profileImage: null
    }
  ]);
  const [errors, setErrors] = useState<{
    [key: number]: { name?: string; email?: string };
  }>({});
  const [selectedUsers, setSelectedUsers] = useState<number[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const MAX_USERS_BEFORE_MODAL = 3; // Threshold for showing modal

  const { data: formFieldsData } = useGetFormFieldsForRoleCategory({
    roleCategoryId: categoryDetails.roleCategoryId
  });

  const fieldNames: string[] =
    formFieldsData?.formFields.map((field) => field.field_name) || [];

  console.log('Form', fieldNames);

  // Todo: dynamic form field for each role category

  const {
    mutate: registerUser,
    isPending,
    isError: registrationError,
    isSuccess: registrationSuccess
  } = useRegisterUser();

  // Add a new user object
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
        subRoleCategoryId: '',
        parent_id: activeUser ? activeUser[0] : 1,
        name: '',
        email: '',
        status: 0,
        bedgeStatus: 2,
        roleCategory: 'ali',
        phoneNumber: '+123123123123',
        passportNumber: 'Qeoi24',
        gender: 'Male',
        collected: false,
        printCount: 3,
        affiliation: 'Company Name',
        badge: {},
        badgeStatus: 2,
        createdAt: new Date().toString(),
        designation: 'Designation',
        firstName: '',
        first_name: 'Example',
        lastName: '',
        last_name: 'User',
        nationality: 'Country',
        printStatus: true,
        profileImage: '/default-avatar.png',
        regNumber: '',
        roleCategoryId: '',
        roleCategoryName: '',
        subRoleCategory: 'Local News',
        subRoleName: '',
        supervisor: 'Supervisor Name',
        userId: '',
        newField: 'some value'
      }
    ]);

    setErrors((prev) => ({
      ...prev,
      [userBox.length]: { name: '', email: '' }
    }));
  };

  // Disable the selected users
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

  // Validate fields
  // const validateFields = () => {
  //   const newErrors: { [key: number]: { name?: string; email?: string } } = {};

  //   userBox.forEach((user, index) => {
  //     // Check if name is provided
  //     if (!user.name) {
  //       newErrors[index] = { ...newErrors[index], name: 'Name is required' };
  //     }

  //     // Check if email is valid
  //     if (!user.email) {
  //       newErrors[index] = {
  //         ...newErrors[index],
  //         email: 'Please fill out this field'
  //       };
  //     } else if (!isValidEmail(user.email)) {
  //       newErrors[index] = {
  //         ...newErrors[index],
  //         email:
  //           'Invalid email: no special characters, spaces, or uppercase letters allowed.'
  //       };
  //     }
  //   });

  //   setErrors(newErrors);
  //   return Object.keys(newErrors).length === 0; // Return true if no errors
  // };

  // Save users
  // const handleSave = () => {
  //   if (validateFields()) {
  //     addUsers(userBox);
  //   }
  // };

  // Cancel users
  const handleCancel = () => {
    cancelUsers(userBox);
  };

  // const toggleSelectUser = (index: number) => {
  //   setSelectedUsers(
  //     (prev) =>
  //       prev.includes(index)
  //         ? prev.filter((i) => i !== index) // Unselect
  //         : [...prev, index] // Select
  //   );
  // };

  // const isValidEmail = (email: string): boolean => {
  //   // Remove spaces and convert to lowercase
  //   email = email.trim();

  //   // Regular expression to allow only alphanumeric, @, and .
  //   const emailRegex = /^[a-z0-9@.]+$/;

  //   // Basic structure check for email
  //   const atIndex = email.indexOf('@');
  //   const dotIndex = email.lastIndexOf('.');

  //   // Ensure no uppercase letters, spaces, and special characters other than @ and .
  //   return (
  //     emailRegex.test(email) &&
  //     atIndex > 0 &&
  //     dotIndex > atIndex &&
  //     dotIndex < email.length - 1 &&
  //     !email.includes(' ') && // Ensure no spaces in the email
  //     email === email.toLowerCase() // Ensure email is all lowercase
  //   );
  // };

  const handleInputChange = (
    index: number,
    field: string,
    value: string | File
  ) => {
    setUserBox((prev) =>
      prev.map((user, i) => (i === index ? { ...user, [field]: value } : user))
    );
  };

  // const validateUser = (user: any) => {
  //   const error: { [field: string]: string } = {};
  //   if (fieldNames.includes('First Name') && !user.firstName) {
  //     error.firstName = 'First name is required';
  //   }
  //   if (fieldNames.includes('Last Name') && !user.lastName) {
  //     error.lastName = 'Last name is required';
  //   }
  //   if (
  //     fieldNames.includes('Email Address') &&
  //     (!user.email || !/\S+@\S+\.\S+/.test(user.email))
  //   ) {
  //     error.email = 'Valid email is required';
  //   }
  //   if (fieldNames.includes('Sub Role') && !user.subRoleCategoryId) {
  //     error.subRoleCategoryId = 'Sub-role category is required';
  //   }
  //   return error;
  // };

  const handleSubmit = () => {
    userBox.forEach((user) => {
      const registrationData = {
        email: user.email,
        first_name: user.firstName,
        last_name: user.lastName,
        phone_number: user.phoneNumber,
        occupation: user.designation,
        national_id: user.nationalId,
        roleCategoryId: categoryDetails.roleCategoryId,
        subRoleCategoryId: categoryDetails.subRoleCategoryId
      };
      registerUser(registrationData);
    });
  };

  useEffect(() => {
    if (registrationSuccess) {
      toast.success('User registered successfully.');
    }

    if (registrationError) {
      toast.error('Failed registered users.');
    }
  }, [registrationSuccess, registrationError]);

  return (
    <div className="min-h-screen w-full max-w-[450px]">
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
          onClick={disableUser}
        >
          - Disable
        </Button>
        <Button
          className="bg-maroon text-white hover:bg-darkmaroon"
          onClick={addUser}
        >
          + Add
        </Button>
      </div>

      <div className="flex h-full min-h-screen w-full flex-col items-center justify-between gap-4 pt-4">
        {/* Dynamic User Boxes */}
        <div className="selectscroll flex max-h-screen w-full flex-col gap-y-4 overflow-y-auto py-4">
          {userBox.map((user, index) => (
            <div key={user.id} className="flex flex-col space-y-4">
              <Input
                placeholder="First Name"
                value={user.firstName || ''}
                onChange={(e) =>
                  handleInputChange(index, 'firstName', e.target.value)
                }
              />

              <Input
                placeholder="Last Name"
                value={user.lastName || ''}
                onChange={(e) =>
                  handleInputChange(index, 'lastName', e.target.value)
                }
              />

              <Input
                placeholder="Email"
                value={user.email || ''}
                onChange={(e) =>
                  handleInputChange(index, 'email', e.target.value)
                }
              />
              {errors[index]?.email && (
                <p className="text-sm text-red-500">{errors[index].email}</p>
              )}
            </div>
          ))}
          {/* {userBox.map((item, index) => {
            const selected = selectedUsers.includes(index);
            return (
              <div
                key={index}
                className="-2 relative w-full rounded-2xl border border-dashed border-black60 p-4"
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
                    label="Full Name"
                    required
                    type="text"
                    placeholder="Full Name"
                    className="text-gray-800"
                    value={item.name}
                    onChange={(e) =>
                      setUserBox((prev) =>
                        prev.map((user, idx) =>
                          idx === index
                            ? { ...user, name: e.target.value }
                            : user
                        )
                      )
                    }
                  />
                  {errors[index]?.name && (
                    <p className="text-red-500">{errors[index].name}</p>
                  )}

                  <Input
                    label="Email"
                    required
                    type="email"
                    placeholder="Email Address"
                    className="text-gray-800"
                    value={item.email}
                    onChange={(e) =>
                      setUserBox((prev) =>
                        prev.map((user, idx) =>
                          idx === index
                            ? { ...user, email: e.target.value }
                            : user
                        )
                      )
                    }
                  />
                  {errors[index]?.email && (
                    <p className="text-red-500">{errors[index].email}</p>
                  )}
                </div>
              </div>
            );
          })} */}
        </div>

        {/* Action Buttons */}
        <div className="flex w-full items-center justify-end gap-x-2">
          <Button
            className="bg-black50 text-white hover:bg-gray-300"
            onClick={handleCancel}
          >
            Cancel
          </Button>
          <Button
            className="bg-maroon text-white hover:bg-darkmaroon"
            onClick={handleSubmit}
          >
            {isPending ? <ButtonLoader /> : 'Save'}
          </Button>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <CloseSubRoleCategoryModal
          isModalOpen={isModalOpen}
          closeModal={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default SupervisorAddSubRoleCategories;
