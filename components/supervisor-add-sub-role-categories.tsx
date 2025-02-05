/* eslint-disable max-lines */
'use client';
import { X } from 'lucide-react';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import PhoneInput from 'react-phone-input-2';
import { useSession } from 'next-auth/react';
import { COUNTRIES, GENDERS } from '@/constants/country';
import { SupervisorSubRoleText } from '@/constants/StaticText/supervisor';
import { useGetFormFieldsForRoleCategory } from '@/react-query/hooks/form/useGetFormByRoleCategoryId';
import { useRegisterUser } from '@/react-query/hooks/form/useRegisterUser';
import { countryPhoneNumberLengths } from '@/utils/CountryphoneNumberLength';
import { validateEmail } from '@/utils/validateEmail';
import {
  validateFeiNumber,
  validatePassportNumber
} from '@/utils/validatePassportNo';
import { validatePhoneNumber } from '@/utils/validatePhoneNumber';
import { CustomUser } from '@/auth.config';
import { useTournament } from '@/context/TournamentContext';
import ButtonLoader from './loaders/ButtonLoader';
import CloseSubRoleCategoryModal from './modal/close-sub-role-category-modal';
import DiscardChangesModal from './modal/discard-changes-modal';
import SaveChangesModal from './modal/save-changes-modal';
import { validateFileSize } from './pages/badge-configuration/utils';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { Input } from './ui/input';

interface User {
  qid: string;
  designation: string;
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  arb_first_name: string;
  arb_last_name: string;
  phone_number?: string;
  phoneNumber?: string;
  occupation: string;
  passport_number?: string;
  affiliation: string;
  nationality: string;
  gender: string;
  roleCategoryId: string;
  subRoleCategoryId: string;
  profileImage?: File;
  status: boolean;
  fei_number?: string;
}

interface CategoryDetails {
  roleCategoryId: string;
  subRoleCategoryId: string;
}

interface SupervisorAddSubRoleCategoriesProps {
  onClose: () => void;
  activeTournament?: any;
  categoryDetails: CategoryDetails;
}

interface ErrorState {
  [key: number]: {
    first_name?: string;
    last_name?: string;
    email?: string;
    phone_number?: string;
    passport_number?: string;
    qid?: string;
    fei_number?: string;
  };
}

const SupervisorAddSubRoleCategories: React.FC<
  SupervisorAddSubRoleCategoriesProps
> = ({ onClose, categoryDetails }) => {
  const [userBox, setUserBox] = useState<User[]>([
    {
      id: Math.random().toString(),
      email: '',
      first_name: '',
      last_name: '',
      arb_first_name: '',
      arb_last_name: '',
      phone_number: '',
      occupation: '',
      passport_number: '',
      affiliation: '',
      nationality: '',
      gender: '',
      roleCategoryId: categoryDetails?.roleCategoryId || '',
      subRoleCategoryId: categoryDetails?.subRoleCategoryId || '',
      profileImage: undefined,
      status: false,
      designation: '',
      qid: '',
      fei_number: ''
    }
  ]);
  const [errors, setErrors] = useState<ErrorState>({});
  const [selectedUsers, setSelectedUsers] = useState<number[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [discardChanges, setIsDiscardChanges] = useState(false);
  const [saveChanges, setIsSaveChanges] = useState(false);

  const { data: session } = useSession();
  const person = session?.user as CustomUser;
  const token = person?.token;

  const { tournamentId } = useTournament();

  const { mutateAsync: registerUser, isPending } = useRegisterUser();

  const { data: formFieldsData } = useGetFormFieldsForRoleCategory({
    roleCategoryId: Number(categoryDetails?.roleCategoryId)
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
        qid: '',
        email: '',
        first_name: '',
        last_name: '',
        arb_first_name: '',
        arb_last_name: '',
        phone_number: '',
        occupation: '',
        passport_number: '',
        affiliation: '',
        nationality: '',
        gender: '',
        roleCategoryId: categoryDetails?.roleCategoryId || '',
        subRoleCategoryId: categoryDetails?.subRoleCategoryId || '',
        profileImage: undefined,
        status: false,
        designation: '',
        fei_number: ''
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
    field: keyof User,
    value: string | File | undefined
  ) => {
    const updatedUsers = [...userBox];

    if (field === 'profileImage' && value instanceof File) {
      updatedUsers[index][field] = value;
    } else if (typeof value === 'string') {
      (updatedUsers[index] as any)[field] = value;
    }
    setUserBox(updatedUsers);
  };

  const validateForm = (user: User, index: number): boolean => {
    let isValid = true;

    // First Name validation
    if (fieldNames.includes('First Name')) {
      if (!user.first_name?.trim()) {
        toast.error(`First name is required for User ${index + 1}`);
        isValid = false;
      }
    }

    // Last Name validation
    if (fieldNames.includes('Last Name')) {
      if (!user.last_name?.trim()) {
        toast.error(`Last name is required for User ${index + 1}`);
        isValid = false;
      }
    }

    // Arabic First Name validation
    if (fieldNames.includes('Arabic First Name')) {
      if (!user.arb_first_name?.trim()) {
        toast.error(`Arabic first name is required for User ${index + 1}`);
        isValid = false;
      }
    }

    // Arabic Last Name validation
    if (fieldNames.includes('Arabic Last Name')) {
      if (!user.arb_last_name?.trim()) {
        toast.error(`Arabic last name is required for User ${index + 1}`);
        isValid = false;
      }
    }

    // Email validation
    if (fieldNames.includes('Email Address')) {
      if (user.email?.trim()) {
        if (!validateEmail(user.email.trim())) {
          toast.error(`A valid email is required for User ${index + 1}`);
          isValid = false;
        }
      }
    }

    // Phone Number validation
    if (fieldNames.includes('Phone Number')) {
      const phoneNumber = (user.phoneNumber || user.phone_number || '').trim();

      if (!phoneNumber) {
        toast.error(`Phone number is required for User ${index + 1}`);
        isValid = false;
      }

      if (phoneNumber.startsWith('974')) {
        if (!validatePhoneNumber(phoneNumber)) {
          toast.error(`Invalid phone number format for User ${index + 1}`);
          isValid = false;
        }
      } else {
        const num = String(phoneNumber.trim());
        const checkCountrycode = countryPhoneNumberLengths(num);

        if (checkCountrycode) {
          toast.error(`${checkCountrycode} ${index + 1}`);
          isValid = false;
        }
      }
    }

    if (fieldNames.includes('QID')) {
      if (!user.qid?.trim()) {
        toast.error(`QID is required for User ${index + 1}`);
        isValid = false;
      }

      const qidRegex = /^[0-9]{11}$/;

      if (!qidRegex.test(user.qid.trim())) {
        toast.error(`QID must be an 11-digit number for User ${index + 1}`);
        isValid = false;
      }
    }

    // Passport Number validation
    if (fieldNames.includes('Passport Number')) {
      if (!user.passport_number?.trim()) {
        toast.error(`Passport number is required for User ${index + 1}`);
        isValid = false;
      }

      if (
        user.passport_number &&
        !validatePassportNumber(user.passport_number.trim())
      ) {
        toast.error(
          `Passport number must be 6-9 alphanumeric characters for User ${
            index + 1
          }.`
        );
        isValid = false;
      }
    }

    // Affiliation validation
    if (fieldNames.includes('Affiliation')) {
      if (!user.affiliation?.trim()) {
        toast.error(`Affiliation is required for User ${index + 1}`);
        isValid = false;
      }
    }

    // Designation validation
    if (fieldNames.includes('Designation')) {
      if (!user.designation?.trim()) {
        toast.error(`Designation is required for User ${index + 1}`);
        isValid = false;
      }
    }

    // Nationality validation
    if (fieldNames.includes('Nationality')) {
      if (!user.nationality?.trim()) {
        toast.error(`Nationality is required for User ${index + 1}`);
        isValid = false;
      }
    }

    // Gender validation
    if (fieldNames.includes('Gender')) {
      if (!user.gender?.trim()) {
        toast.error(`Gender is required for User ${index + 1}`);
        isValid = false;
      }
    }

    // FEI Number validation
    if (fieldNames.includes('FEI Number')) {
      if (user.fei_number && !validateFeiNumber(user.fei_number?.trim())) {
        toast.error(
          `FEI Number must be alphanumeric and contain only letters and numbers for User ${
            index + 1
          }.`
        );
        isValid = false;
      }
    }

    // Profile Image validation
    if (fieldNames.includes('Profile Image')) {
      if (!user.profileImage) {
        toast.error(`Profile image is required for User ${index + 1}`);
        isValid = false;
      }
    }

    return isValid;
  };

  const handleSave = () => {
    let allValid = true;

    userBox.forEach((user, index) => {
      if (!validateForm(user, index)) {
        allValid = false;
      }
    });

    if (!allValid) {
      toast.error('Please fix the validation errors');
      return;
    }

    setIsSaveChanges(true);
  };

  const handleSubmit = async () => {
    // Validate all users first before making any API calls
    for (let i = 0; i < userBox.length; i++) {
      const user = userBox[i];

      // First Name validation
      if (fieldNames.includes('First Name')) {
        if (!user.first_name?.trim()) {
          toast.error(`First name is required for User ${i + 1}`);
          return;
        }
      }

      // Last Name validation
      if (fieldNames.includes('Last Name')) {
        if (!user.last_name?.trim()) {
          toast.error(`Last name is required for User ${i + 1}`);
          return;
        }
      }

      // Arabic First Name validation
      if (fieldNames.includes('Arabic First Name')) {
        if (!user.arb_first_name?.trim()) {
          toast.error(`Arabic first name is required for User ${i + 1}`);
          return;
        }
      }

      // Arabic Last Name validation
      if (fieldNames.includes('Arabic Last Name')) {
        if (!user.arb_last_name?.trim()) {
          toast.error(`Arabic last name is required for User ${i + 1}`);
          return;
        }
      }

      // Email validation
      if (fieldNames.includes('Email Address')) {
        if (user.email?.trim()) {
          if (!validateEmail(user.email.trim())) {
            toast.error(`A valid email is required for User ${i + 1}`);
            return;
          }
        }
      }

      if (fieldNames.includes('QID')) {
        if (!user.qid?.trim()) {
          toast.error(`QID is required for User ${i + 1}`);
          return;
        }

        const qidRegex = /^[0-9]{11}$/;

        if (!qidRegex.test(user.qid.trim())) {
          toast.error(`QID must be an 11-digit number for User ${i + 1}`);
          return;
        }
      }

      // Passport Number validation
      if (fieldNames.includes('Passport Number')) {
        if (!user.passport_number?.trim()) {
          toast.error(`Passport number is required for User ${i + 1}`);
          return;
        }

        if (!validatePassportNumber(user.passport_number.trim())) {
          toast.error(
            `Passport number must be 6-9 alphanumeric characters for User ${
              i + 1
            }.`
          );
          return;
        }
      }

      // Phone Number validation
      if (fieldNames.includes('Phone Number')) {
        const phoneNumber = (
          user.phoneNumber ||
          user.phone_number ||
          ''
        ).trim();

        if (!phoneNumber) {
          toast.error(`Phone number is required for User ${i + 1}`);
          return;
        }

        if (!validatePhoneNumber(phoneNumber)) {
          toast.error(`Invalid phone number format for User ${i + 1}`);
          return;
        }
      }

      // Affiliation validation
      if (fieldNames.includes('Affiliation')) {
        if (!user.affiliation?.trim()) {
          toast.error(`Affiliation is required for User ${i + 1}`);
          return;
        }
      }

      // Designation validation
      if (fieldNames.includes('Designation')) {
        if (!user.designation?.trim()) {
          toast.error(`Designation is required for User ${i + 1}`);
          return;
        }
      }

      // Nationality validation
      if (fieldNames.includes('Nationality')) {
        if (!user.nationality?.trim()) {
          toast.error(`Nationality is required for User ${i + 1}`);
          return;
        }
      }

      // Gender validation
      if (fieldNames.includes('Gender')) {
        if (!user.gender?.trim()) {
          toast.error(`Gender is required for User ${i + 1}`);
          return;
        }
      }

      // FEI validation
      if (fieldNames.includes('Passport Number')) {
        if (user.fei_number?.trim()) {
          if (!validateFeiNumber(user.fei_number?.trim())) {
            toast.error(
              `FEI Number must be alphanumeric and contain only letters and numbers for User ${
                i + 1
              }.`
            );
            return;
          }
        }
      }

      // Profile Image validation
      if (fieldNames.includes('Profile Image')) {
        if (!user.profileImage) {
          toast.error(`Profile image is required for User ${i + 1}`);
          return;
        }
      }
    }

    // If all validations pass, proceed with API calls
    try {
      for (const user of userBox) {
        const registrationData = {
          token,
          first_name: user.first_name?.trim() || '',
          last_name: user.last_name?.trim() || '',
          email: user.email?.trim() || '',
          phone_number: user.phone_number || user.phoneNumber || '',
          occupation: user.occupation?.trim() || '',
          national_id: (user.qid || user.qid || '')?.trim(),
          passport_number: (
            user.passport_number ||
            user.passport_number ||
            ''
          )?.trim(),
          affiliation: user.affiliation?.trim() || '',
          nationality: user.nationality?.trim() || '',
          gender: user.gender?.trim() || '',
          roleCategoryId: user.roleCategoryId || '',
          subRoleCategoryId: user.subRoleCategoryId || '',
          arb_first_name: user.arb_first_name?.trim() || '',
          arb_last_name: user.arb_last_name?.trim() || '',
          designation: user.designation?.trim() || '',
          fei_number: user.fei_number?.trim() || '',
          externalForm: true,
          profileImage: user.profileImage,
          tournamentId: tournamentId?.toString()
        };

        await registerUser(registrationData);
      }

      toast.success('People registered successfully');
      handleDiscard();
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : 'Error registering user';
      toast.error(errorMessage);
    }
  };

  const handleCancel = () => {
    onClose();
    setIsDiscardChanges(true);
  };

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
        email: '',
        first_name: '',
        last_name: '',
        arb_first_name: '',
        arb_last_name: '',
        phone_number: '',
        occupation: '',
        passport_number: '',
        affiliation: '',
        nationality: '',
        gender: '',
        roleCategoryId: categoryDetails?.roleCategoryId || '',
        subRoleCategoryId: categoryDetails?.subRoleCategoryId || '',
        profileImage: undefined,
        status: false,
        designation: '',
        qid: ''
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
      user.passport_number ||
      user.affiliation ||
      user.nationality ||
      user.gender ||
      user.designation ||
      user.qid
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
                  {fieldNames.includes('First Name') && (
                    <>
                      <Input
                        label="First Name"
                        required
                        type="text"
                        placeholder="English First Name"
                        className="text-gray-800"
                        value={user.first_name || ''}
                        onChange={(e) =>
                          handleInputChange(index, 'first_name', e.target.value)
                        }
                        onInvalid={(
                          e: React.InvalidEvent<HTMLInputElement>
                        ) => {
                          e.preventDefault();
                          toast.error('First name is required');
                        }}
                      />
                      {errors[index]?.first_name && (
                        <p className="text-red-500">
                          {errors[index].first_name}
                        </p>
                      )}
                    </>
                  )}
                  {fieldNames.includes('Last Name') && (
                    <>
                      <Input
                        label="Last Name"
                        required
                        type="text"
                        placeholder="English Last Name"
                        className="text-gray-800"
                        value={user.last_name}
                        onChange={(e) =>
                          handleInputChange(index, 'last_name', e.target.value)
                        }
                        onInvalid={(
                          e: React.InvalidEvent<HTMLInputElement>
                        ) => {
                          e.preventDefault();
                          toast.error('Last name is required');
                        }}
                      />
                      {errors[index]?.last_name && (
                        <p className="text-red-500">
                          {errors[index].last_name}
                        </p>
                      )}
                    </>
                  )}
                  {fieldNames.includes('Arabic First Name') && (
                    <div className="relative">
                      <Input
                        label="Arabic First Name"
                        type="text"
                        required
                        placeholder="Arabic First Name"
                        value={user?.arb_first_name || ''}
                        onChange={(e) => handleArabicFirstNameChange(e, index)}
                        className="placeholder-left peer mt-2 text-right text-gray-800"
                        style={{ textAlign: 'right' }}
                        onInvalid={(
                          e: React.InvalidEvent<HTMLInputElement>
                        ) => {
                          e.preventDefault();
                          toast.error('Arabic first name is required');
                        }}
                      />
                    </div>
                  )}
                  {fieldNames.includes('Arabic Last Name') && (
                    <div className="relative">
                      <Input
                        label="Arabic Last Name"
                        type="text"
                        required
                        placeholder="Arabic Last Name"
                        value={user.arb_last_name || ''}
                        onChange={(e) => handleArabicLastNameChange(e, index)}
                        className="placeholder-left peer mt-2 text-right text-gray-800"
                        style={{ textAlign: 'right' }}
                        onInvalid={(
                          e: React.InvalidEvent<HTMLInputElement>
                        ) => {
                          e.preventDefault();
                          toast.error('Arabic last name is required');
                        }}
                      />
                    </div>
                  )}
                  {fieldNames.includes('Email Address') && (
                    <>
                      <Input
                        label="Email"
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
                    </>
                  )}
                  {fieldNames.includes('Phone Number') && (
                    <div className="mb-2 rounded-lg bg-white px-3 py-2">
                      <label className="block text-sm text-gray-500">
                        Phone Number *
                      </label>
                      <PhoneInput
                        country="qa"
                        inputProps={{
                          name: 'phone',
                          required: true
                        }}
                        value={user.phoneNumber || ''}
                        excludeCountries={['il']}
                        placeholder="Phone Number"
                        onChange={(value: string) => {
                          handleInputChange(index, 'phone_number', value);
                        }}
                        inputClass="!w-full !rounded-lg !border-none !bg-white !text-gray-700"
                        buttonClass="!bg-white !border-none !rounded-l-lg"
                        containerClass="!w-full !rounded-lg"
                      />
                      {errors[index]?.phone_number && (
                        <p className="mt-1 text-red-500">
                          {errors[index].phone_number}
                        </p>
                      )}
                    </div>
                  )}
                  {fieldNames.includes('QID') && (
                    <div className="relative">
                      <Input
                        label="QID"
                        required
                        type="text"
                        placeholder="Enter QID (11 digits)"
                        value={user.qid || ''}
                        onChange={(e) =>
                          handleInputChange(index, 'qid', e.target.value)
                        }
                        className="peer mt-2 text-gray-800"
                        onInvalid={(
                          e: React.InvalidEvent<HTMLInputElement>
                        ) => {
                          e.preventDefault();
                          toast.error('QID is required');
                        }}
                      />
                      <p className="mt-1 text-xs text-gray-500">
                        QID must be an 11-digit number.
                      </p>
                    </div>
                  )}
                  {fieldNames.includes('Passport Number') && (
                    <div className="relative">
                      <Input
                        label="Passport No"
                        type="text"
                        placeholder="G61E74U52"
                        required
                        className="peer mt-2 text-gray-800"
                        onChange={(e) =>
                          handleInputChange(
                            index,
                            'passport_number',
                            e.target.value.toUpperCase()
                          )
                        }
                        value={user.passport_number || ''}
                        onInvalid={(
                          e: React.InvalidEvent<HTMLInputElement>
                        ) => {
                          e.preventDefault();
                          toast.error('Passport number is required');
                        }}
                      />
                      {errors[index]?.passport_number && (
                        <p className="text-red-500">
                          {errors[index].passport_number}
                        </p>
                      )}
                    </div>
                  )}
                  {fieldNames.includes('Affiliation') && (
                    <div className="relative">
                      <Input
                        label="Affiliation"
                        type="text"
                        placeholder="Affiliation"
                        required
                        className="peer mt-2 text-gray-800"
                        onChange={(e) =>
                          handleInputChange(
                            index,
                            'affiliation',
                            e.target.value
                          )
                        }
                        value={user.affiliation || ''}
                        onInvalid={(
                          e: React.InvalidEvent<HTMLInputElement>
                        ) => {
                          e.preventDefault();
                          toast.error('Affiliation is required');
                        }}
                      />
                    </div>
                  )}
                  {fieldNames.includes('Designation') && (
                    <div className="relative">
                      <Input
                        label="Designation"
                        type="text"
                        placeholder="Designation"
                        required
                        className="peer mt-2 text-gray-800"
                        value={user.designation || ''}
                        onChange={(e) =>
                          handleInputChange(
                            index,
                            'designation',
                            e.target.value
                          )
                        }
                        onInvalid={(
                          e: React.InvalidEvent<HTMLInputElement>
                        ) => {
                          e.preventDefault();
                          toast.error('Designation is required');
                        }}
                      />
                    </div>
                  )}
                  {fieldNames.includes('Nationality') && (
                    <div className="mb-2 rounded-lg bg-white px-3 py-2">
                      <label className="block text-sm text-gray-500">
                        Nationality *
                      </label>
                      <select
                        title="Nationality"
                        required
                        className="w-full rounded-lg border border-none bg-white text-gray-700"
                        onChange={(e) =>
                          handleInputChange(
                            index,
                            'nationality',
                            e.target.value
                          )
                        }
                        value={user.nationality || ''}
                        onInvalid={(
                          e: React.InvalidEvent<HTMLSelectElement>
                        ) => {
                          e.preventDefault();
                          toast.error('Nationality is required');
                        }}
                      >
                        <option value="">Select a Nationality</option>
                        {COUNTRIES.map((country, i) => (
                          <option key={i} value={country.code}>
                            {`${country.name} - ${country.arabicName}`}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                  {fieldNames.includes('Gender') && (
                    <div className="mb-2 rounded-lg bg-white px-3 py-2">
                      <label className="block text-sm text-gray-500">
                        Gender *
                      </label>
                      <select
                        title="Gender"
                        required
                        className="w-full rounded-lg border border-none bg-white text-gray-700"
                        onChange={(e) =>
                          handleInputChange(index, 'gender', e.target.value)
                        }
                        value={user.gender || ''}
                        onInvalid={(
                          e: React.InvalidEvent<HTMLSelectElement>
                        ) => {
                          e.preventDefault();
                          toast.error('Gender is required');
                        }}
                      >
                        <option value="">Select a Gender</option>
                        {GENDERS.map((genderOption, i) => (
                          <option key={i} value={genderOption.code}>
                            {`${genderOption.name} - ${genderOption.arabicName}`}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {fieldNames.includes('FEI Number') && (
                    <div className="relative">
                      <Input
                        label="FEI Number"
                        type="text"
                        placeholder="ABCD12345"
                        required
                        className="peer mt-2 text-gray-800"
                        onChange={(e) =>
                          handleInputChange(
                            index,
                            'fei_number',
                            e.target.value.toUpperCase()
                          )
                        }
                        value={user.fei_number || ''}
                        onInvalid={(
                          e: React.InvalidEvent<HTMLInputElement>
                        ) => {
                          e.preventDefault();
                          toast.error('FEI number is required');
                        }}
                      />
                      {errors[index]?.fei_number && (
                        <p className="text-red-500">
                          {errors[index].fei_number}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="mt-4">
                    <label className="block text-sm font-semibold text-gray-700">
                      Upload Photo *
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
                            required={!user.profileImage}
                            onChange={(e) => handleFileChange(e, index)}
                          />
                        </p>
                      </div>
                    </div>

                    {/* Show file name if a file is selected */}
                    {user.profileImage ? (
                      <div className="mt-2 flex w-full justify-between text-sm text-gray-600 ">
                        <p>File Selected: {user?.profileImage?.name}</p>
                        <button
                          onClick={() => handleRemoveImage(index)}
                          className="text-sm text-red-500 hover:underline"
                        >
                          Remove Image
                        </button>
                      </div>
                    ) : (
                      <p className="mt-2 text-sm text-red-500">
                        Please upload a profile image
                      </p>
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
