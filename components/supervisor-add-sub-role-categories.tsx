/* eslint-disable max-lines */
'use client';
import { X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import PhoneInput from 'react-phone-input-2';
import { COUNTRIES, GENDERS } from '@/constants/country';
import { SupervisorSubRoleText } from '@/constants/StaticText/supervisor';
import { useGetFormFieldsForRoleCategory } from '@/react-query/hooks/form/useGetFormByRoleCategoryId';
import { useRegisterUser } from '@/react-query/hooks/form/useRegisterUser';
import { validateEmail } from '@/utils/validateEmail';
import { validatePassportNumber } from '@/utils/validatePassportNo';
import { validatePhoneNumber } from '@/utils/validatePhoneNumber';
import ButtonLoader from './loaders/ButtonLoader';
import CloseSubRoleCategoryModal from './modal/close-sub-role-category-modal';
import DiscardChangesModal from './modal/discard-changes-modal';
import SaveChangesModal from './modal/save-changes-modal';
import { validateFileSize } from './pages/badge-configuration/utils';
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
    mutateAsync: registerUser,
    isPending,
    isSuccess: registrationSuccess
  } = useRegisterUser();

  const { data: formFieldsData } = useGetFormFieldsForRoleCategory({
    roleCategoryId: ''
  });

  const fieldNames: string[] =
    formFieldsData?.formFields.map((field) => field.field_name) || [];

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
    for (const user of userBox) {
      const registrationData = {
        email: user.email,
        first_name: user.firstName,
        last_name: user.lastName,
        arb_first_name: user.arb_first_name,
        arb_last_name: user.arb_last_name,
        phone_number: user.phoneNumber,
        occupation: user.designation,
        national_id: user.nationalId,
        nationality: user.nationality,
        gender: user.gender,
        affiliation: user.affiliation,
        roleCategoryId: categoryDetails.roleCategoryId || '',
        subRoleCategoryId: categoryDetails.subRoleCategoryId || '',
        profileImage: user.profileImage || undefined,
        status: false,
        externalForm: true
      };

      try {
        await registerUser(registrationData);
      } catch (error: any) {
        toast.error(error?.message);
      }
    }

    handleDiscard();
  };

  const handleCancel = () => {
    onClose();
    setIsDiscardChanges(true);
  };

  const handleSave = () => {
    const newErrors: {
      [key: number]: {
        phoneNumber: string;
        national_id: string; name?: string; last?: string; email?: string 
};
    } = {};
    let hasError = false;

    userBox.forEach((user, index) => {
      newErrors[index] = { phoneNumber: '', national_id: '' };

      if (fieldNames.includes('First Name')) {
        if (!user.first_name || !user.first_name.trim()) {
          newErrors[index].name = 'First name is required';
          hasError = true;
        }
      }

      if (fieldNames.includes('Last Name')) {
        if (!user.last_name || !user.last_name.trim()) {
          newErrors[index].last = 'Last name is required';
          hasError = true;
        }
      }

      if (fieldNames.includes('Email Address')) {
        if (!user.email || !user.email.trim()) {
          newErrors[index].email = 'Email is required';
          hasError = true;
        } else if (!validateEmail(user.email.trim())) {
          newErrors[index].email = 'Invalid email format';
          hasError = true;
        }
      }

      if (fieldNames.includes('Phone Number') && user.phoneNumber) {
        if (!validatePhoneNumber(user.phoneNumber)) {
          newErrors[index].phoneNumber = 'Invalid phone number format';
          hasError = true;
        }
      }

      if (fieldNames.includes('QID/Passport Number') && user.national_id && user.national_id.trim()) {
        if (!validatePassportNumber(user.national_id.trim())) {
          newErrors[index].national_id = 'Invalid passport number format';
          hasError = true;
        }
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
      toast.success('Individual registered successfully.');
    }
  }, [registrationSuccess]);

  const toggleSelectUser = (index: number) => {
    setSelectedUsers((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;
    
    if (file && !validateFileSize(file.size)) {
      toast.error('Image size must be less than 10MB');
      event.target.value = '';
      return;
    }

    setUserBox((prevUserBox) =>
      prevUserBox.map((user, i) =>
        i === index ? { ...user, profileImage: file } : user
      )
    );
  };

  const handleDiscard = () => {
    setUserBox([
      {
        id: Math.random().toString(),
        subRoleCategoryId: '',
        first_name: '',
        last_name: '',
        email: '',
        phoneNumber: '',
        designation: '',
        nationalId: '',
        affiliation: '',
        nationality: '',
        profileImage: undefined,
        arb_first_name: '',
        arb_last_name: '',
        phone_number: '',
        occupation: ''
      }
    ]);
    setErrors({});
  };

  const isEmpty = !userBox.some(
    (user) =>
      user.first_name ||
      user.last_name ||
      user.email ||
      user.arb_first_name ||
      user.arb_last_name ||
      user.phone_number ||
      user.occupation ||
      user.national_id ||
      user.affiliation ||
      user.nationality
  );

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, index: number) => {
    e.preventDefault();
    e.stopPropagation();

    const droppedFile = e.dataTransfer.files[0];

    if (droppedFile) {
      if (!validateFileSize(droppedFile.size)) {
        toast.error('Image size must be less than 10MB');
        return;
      }
      setUserBox((prevUserBox) =>
        prevUserBox.map((user, i) =>
          i === index ? { ...user, profileImage: droppedFile } : user
        )
      );
    }
  };

  const handleRemoveImage = (index: number) => {
    setUserBox((prev) =>
      prev.map((user, i) =>
        i === index ? { ...user, profileImage: undefined } : user
      )
    );

    const fileInput = document.getElementById(
      `fileInput-${index}`
    ) as HTMLInputElement;

    if (fileInput) {
      fileInput.value = '';
    }
  };

  const handleArabicFirstNameChange = (e: any, index: number) => {
    const value = e.target.value;
    const arabicRegex = /^[\u0600-\u06FF\s]+$/;

    if (value === '' || arabicRegex.test(value)) {
      handleInputChange(index, 'arb_first_name', value);
    } else {
      toast.error('Only Arabic text is allowed for Arabic First Name');
    }
  };

  const handleArabicLastNameChange = (e: any, index: number) => {
    const value = e.target.value;
    const arabicRegex = /^[\u0600-\u06FF\s]+$/;

    if (value === '' || arabicRegex.test(value)) {
      handleInputChange(index, 'arb_last_name', value);
    } else {
      toast.error('Only Arabic text is allowed for Arabic Last Name');
    }
  };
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
                    value={user.first_name || ''}
                    onChange={(e) =>
                      handleInputChange(index, 'first_name', e.target.value)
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
                    value={user.last_name}
                    onChange={(e) =>
                      handleInputChange(index, 'last_name', e.target.value)
                    }
                  />
                  {errors[index]?.last && (
                    <p className="text-red-500">{errors[index].last}</p>
                  )}
                  {!fieldNames.includes('Arabic First Name') && (
                    <div className="relative">
                      <Input
                        label="Arabic First Name"
                        type="text"
                        placeholder="Arabic First Name"
                        value={user?.arb_first_name || ''}
                        onChange={(e) => handleArabicFirstNameChange(e, index)}
                        className="placeholder-left peer mt-2 text-right text-gray-800"
                        style={{ textAlign: 'right' }}
                      />
                    </div>
                  )}
                  {!fieldNames.includes('Arabic Last Name') && (
                    <div className="relative">
                      <Input
                        label="Arabic Last Name"
                        type="text"
                        placeholder="Arabic Last Name"
                        value={user.arb_last_name || ''}
                        onChange={(e) => handleArabicLastNameChange(e, index)}
                        className="placeholder-left peer mt-2 text-right text-gray-800"
                        style={{ textAlign: 'right' }}
                      />
                    </div>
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
                  {!fieldNames.includes('Phone Number') && (
                    <div className="relative">
                      <PhoneInput
                        country="qa"
                        value={user.phoneNumber || ''}
                        excludeCountries={['il']}
                        placeholder="Phone Number"
                        onChange={(value: string) => {
                          handleInputChange(index, 'phoneNumber', value);
                        }}
                        inputClass="!h-14 !w-full !rounded-lg !border !border-gray-300 !bg-white !pr-4 !pb-0 !pt-3 !text-base !text-gray-800 !shadow-sm !transition-colors !focus:border-indigo-500 !focus:ring-1 !focus:ring-indigo-500 !focus-visible:outline-none !placeholder-gray-400"
                        buttonClass="!bg-white !border-r-2 !border-gray-300 !h-14 !pt-3 !rounded-l-lg"
                        containerClass="phone-input-container"
                        dropdownStyle={{
                          backgroundColor: 'white',
                          color: 'black'
                        }}
                      />
                    </div>
                  )}
                  {fieldNames.includes('QID') && (
                    <div className="relative">
                      <Input
                        label="Passport No"
                        type="text"
                        placeholder="QID No."
                        className="peer mt-2 text-gray-800"
                      />
                    </div>
                  )}
                  {fieldNames.includes('QID/Passport Number') && (
                    <div className="relative">
                      <Input
                        label="Passport No"
                        type="text"
                        placeholder="Passport No"
                        className="peer mt-2 text-gray-800"
                        onChange={(e) =>
                          handleInputChange(index, 'nationalId', e.target.value)
                        }
                        value={user.nationalId || ''}
                      />
                    </div>
                  )}
                  {fieldNames.includes('Affiliation') && (
                    <div className="relative">
                      <Input
                        label="Affiliation"
                        type="text"
                        placeholder="Affiliation"
                        className="peer mt-2 text-gray-800"
                        onChange={(e) =>
                          handleInputChange(
                            index,
                            'affiliation',
                            e.target.value
                          )
                        }
                        value={user.affiliation || ''}
                      />
                    </div>
                  )}
                  {fieldNames.includes('Designation') && (
                    <div className="relative">
                      <Input
                        type="text"
                        label="Designation"
                        placeholder="Designation"
                        className="peer mt-2 text-gray-800"
                        value={user.designation || ''}
                        onChange={(e) =>
                          handleInputChange(
                            index,
                            'designation',
                            e.target.value
                          )
                        }
                      />
                    </div>
                  )}
                  {fieldNames.includes('Nationality') && (
                    <div className="relative w-full">
                      <select
                        title="Nationality"
                        className="h-14 w-full rounded-lg border border-gray-300 bg-white px-2 pb-0 pt-3 text-base text-gray-400 shadow-sm transition-colors focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus-visible:outline-none"
                        onChange={(e) =>
                          handleInputChange(
                            index,
                            'nationality',
                            e.target.value
                          )
                        }
                        value={user.nationality || ''}
                      >
                        <option value="" disabled>
                          Select a Nationality
                        </option>
                        {COUNTRIES.map((country, index) => (
                          <option key={index} value={country.code}>
                            {`${country.name} - ${country.arabicName}`}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                  {fieldNames.includes('Gender') && (
                    <div className="relative w-full">
                      <select
                        title="Gender"
                        className="h-14 w-full rounded-lg border border-gray-300 bg-white px-2 pb-0 pt-3 text-base text-gray-400 shadow-sm transition-colors focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus-visible:outline-none"
                        onChange={(e) =>
                          handleInputChange(index, 'gender', e.target.value)
                        }
                        value={user.gender || ''}
                      >
                        <option value="">Select a Gender</option>
                        {GENDERS.map((gender, index) => (
                          <option key={index} value={gender.code}>
                            {`${gender.name} - ${gender.arabicName}`}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="mt-4">
                    <label className="block text-sm font-semibold text-gray-700">
                      Upload Photo
                    </label>
                    <div
                      onDragOver={handleDragOver}
                      onDrop={(e) => handleDrop(e, index)}
                      className="flex items-center justify-center rounded-lg border-2 border-dashed p-4"
                    >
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
                              document
                                .getElementById(`fileInput-${index}`)
                                ?.click();
                            }}
                          >
                            click to upload
                          </a>
                          <input
                            type="file"
                            id={`fileInput-${index}`}
                            accept="image/*"
                            className="sr-only"
                            onChange={(e) => handleFileChange(e, index)}
                          />
                        </p>
                      </div>
                    </div>

                    {/* Show file name if a file is selected */}
                    {user.profileImage && (
                      <div className="mt-2 flex w-full justify-between text-sm text-gray-600 ">
                        <p>File Selected: {user?.profileImage?.name}</p>
                        <button
                          onClick={() => handleRemoveImage(index)}
                          className="text-sm text-red-500 hover:underline"
                        >
                          Remove Image
                        </button>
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
        entityName="Individual List ?"
        isModalOpen={discardChanges}
        closeModal={() => setIsDiscardChanges(false)}
        handleDiscard={handleDiscard}
      />

      <SaveChangesModal
        supervisor={true}
        entityName="Individual List ?"
        isModalOpen={saveChanges}
        closeModal={() => setIsSaveChanges(false)}
        handleSave={handleSubmit}
      />
    </>
  );
};

export default SupervisorAddSubRoleCategories;
