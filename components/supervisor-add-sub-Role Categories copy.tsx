'use client';
import { SupervisorSubRoleText } from '@/constants/StaticText/supervisor';
import { X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import React, { useState } from 'react';
import { Checkbox } from './ui/checkbox';

interface SupervisorAddSubRoleCategoriesProps {
  onClose: () => void;
  activeUser: any;
  addUsers: (users: any[]) => void;
  cancelUsers: (users: any[]) => void;
}

const SupervisorAddSubRoleCategories: React.FC<
  SupervisorAddSubRoleCategoriesProps
> = ({ onClose, addUsers, cancelUsers, activeUser }) => {
  const [userBox, setUserBox] = useState<{ name: string; email: string }[]>([]);
  const [errors, setErrors] = useState<{
    [key: number]: { name?: string; email?: string };
  }>({});
  const [selectedUsers, setSelectedUsers] = useState<number[]>([]);
  if (selectedUsers) {
    console.log('activeUser', selectedUsers);
  }
  // Add a new user object
  const addUser = () => {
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
        createdAt: new Date().toString(), // Assuming you want a dynamic creation date.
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
        newField: 'some value' // New static field added
      }
    ]);
    setErrors((prev) => ({
      ...prev,
      [userBox.length]: { name: '', email: '' }
    }));
  };

  // Disable the last user
  const disableUser = () => {
    setUserBox((prev) =>
      prev.filter((_, index) => !selectedUsers.includes(index))
    );
    setErrors((prev) => {
      const updatedErrors = { ...prev };
      delete updatedErrors[userBox.length - 1];
      return updatedErrors;
    });
    setSelectedUsers([]);
  };

  // Validate fields
  const validateFields = () => {
    const newErrors: { [key: number]: { name?: string; email?: string } } = {};
    userBox.forEach((user, index) => {
      if (!user.name) {
        newErrors[index] = { ...newErrors[index], name: 'Name is required' };
      }
      if (!user.email) {
        newErrors[index] = { ...newErrors[index], email: 'Email is required' };
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Return true if no errors
  };

  // Save users
  const handleSave = () => {
    if (validateFields()) {
      addUsers(userBox);
    }
  };

  // Cancel users
  const handleCancel = () => {
    cancelUsers(userBox);
  };

  const toggleSelectUser = (index: number) => {
    setSelectedUsers(
      (prev) =>
        prev.includes(index)
          ? prev.filter((i) => i !== index) // Unselect
          : [...prev, index] // Select
    );
  };

  return (
    <div className="min-h-screen w-full  max-w-[450px]">
      {/* Header */}
      <div className="mb-3 flex items-center justify-between">
        <h2 className="pt-2 text-lg text-black">
          {SupervisorSubRoleText.AddUserToSubRoleCategories}
        </h2>
        <button onClick={onClose} className="focus:outline-none">
          <X className="text-gray-500" />
        </button>
      </div>
      <div className="flex items-center  justify-end gap-x-2 self-end">
        <Button className="bg-black50 text-white" onClick={disableUser}>
          - Disable
        </Button>
        <Button className="bg-maroon text-white" onClick={addUser}>
          + Add
        </Button>
      </div>

      <div className="flex h-[90%] w-full flex-col items-center justify-between gap-4 py-4">
        {/* Dynamic User Boxes */}
        <div className="selectscroll flex min-h-screen w-full flex-col gap-y-4 overflow-y-auto py-4">
          {userBox.map((item, index) => {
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
                    <p className="text-sm text-red-500">{errors[index].name}</p>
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
                    <p className="text-sm text-red-500">
                      {errors[index].email}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Save/Cancel Buttons */}
        <div className="flex w-full items-center justify-end gap-x-2">
          <Button className="bg-black50 text-white" onClick={handleCancel}>
            Cancel
          </Button>
          <Button className="bg-maroon text-white" onClick={handleSave}>
            Save
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SupervisorAddSubRoleCategories;
