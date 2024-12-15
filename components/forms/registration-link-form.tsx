/* eslint-disable max-lines */
'use client';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import PhoneInput from 'react-phone-input-2';
import Loading from '@/app/loading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { COUNTRIES, GENDERS } from '@/constants/country';
import Logo from '@/public/logo.svg';
import { useGetFormFieldsForRoleCategory } from '@/react-query/hooks/form/useGetFormByRoleCategoryId';
import { useRegisterUser } from '@/react-query/hooks/form/useRegisterUser';
import { validateEmail } from '@/utils/validateEmail';
import { validatePassportNumber } from '@/utils/validatePassportNo';
import { validatePhoneNumber } from '@/utils/validatePhoneNumber';
import 'react-phone-input-2/lib/style.css';
import ButtonLoader from '../loaders/ButtonLoader';
import { validateFileSize } from '../pages/badge-configuration/utils';

interface FormData {
  [key: string]: string;
}

export default function RegistrationForm() {
  const [formData, setFormData] = useState<FormData>({});
  const [tournamentName, setTournamentName] = useState('');
  const [roleCategory, setRoleCategory] = useState('');
  const [roleCategoryId, setRoleCategoryId] = useState<string | null>(null);
  const [subRoleCategories, setSubRoleCategories] = useState<any[]>([]);
  const [profileImage, setProfileImage] = useState<File | undefined>(undefined);

  // Get roleCategory from URL on mount
  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const id = queryParams.get('roleCategory');
    setRoleCategoryId(id);
  }, []);

  const {
    mutateAsync: registerUser,
    isPending,
    isSuccess: registrationSuccess
  } = useRegisterUser();

  const { 
    data: formFieldsData, 
    isLoading, 
    error 
  } = useGetFormFieldsForRoleCategory({
    roleCategoryId: roleCategoryId || ''
  });

  useEffect(() => {
    if (registrationSuccess) {
      toast.success('Individual registered successfully.');
      window.location.href = '/registration-filled';
    }
  }, [registrationSuccess]);

  useEffect(() => {
    if (isLoading) {
      return;
    }

    if (error && !formFieldsData) {
      window.location.replace('/registration-error');
      return;
    }

    if(formFieldsData){
      setSubRoleCategories(formFieldsData.subRoleCategories || []);
      setTournamentName(formFieldsData.tournamentName);
      setRoleCategory(formFieldsData.roleCategory);
    }
  }, [isLoading, formFieldsData, error]);

  if (isLoading) {
    return <Loading />;
  }

  if (!formFieldsData?.formFields?.length || !roleCategoryId) {
    return null;
  }

  const fieldNames: string[] = formFieldsData.formFields.map((field) => field.field_name);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prevData) => ({ ...prevData, [field]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files ? e.target.files[0] : undefined;

    if (file && !validateFileSize(file.size)) {
      toast.error('Image size must be less than 10MB');
      e.target.value = '';
      return;
    }

    setProfileImage(file);
  };

  const handleRemoveImage = () => {
    setProfileImage(undefined);

    const fileInput = document.getElementById('fileInput') as HTMLInputElement;

    if (fileInput) {
      fileInput.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (fieldNames.includes('First Name') && (!formData.firstName || !formData.firstName.trim())) {
      toast.error('First name is required');
      return;
    }

    if (fieldNames.includes('Last Name') && (!formData.lastName || !formData.lastName.trim())) {
      toast.error('Last name is required');
      return;
    }

    if (fieldNames.includes('Email Address')) {
      if (!formData.email || !validateEmail(formData.email)) {
        toast.error('A valid email is required');
        return;
      }
    }

    if (fieldNames.includes('Phone Number') && formData.phoneNumber) {
      if (!validatePhoneNumber(formData.phoneNumber)) {
        toast.error('Please enter a valid phone number');
        return;
      }
    }

    if (fieldNames.includes('QID/Passport Number') && formData.passportNumber) {
      if (!validatePassportNumber(formData.passportNumber.trim())) {
        toast.error('Passport number must be 6-9 alphanumeric characters.');
        return;
      }
    }

    if (fieldNames.includes('Sub Role') && !formData.subRoleCategory) {
      toast.error('Sub-role category is required');
      return;
    }

    const registrationData = {
      email: formData.email,
      first_name: formData.firstName,
      last_name: formData.lastName,
      arb_first_name: formData.arb_first_name,
      arb_last_name: formData.arb_last_name,
      phone_number: formData.phoneNumber,
      occupation: formData.designation,
      national_id: formData.nationalId,
      roleCategoryId: roleCategoryId || '',
      subRoleCategoryId: formData.subRoleCategory || '',
      affiliation: formData.affiliation || '',
      nationality: formData.nationality || '',
      gender: formData.gender || '',
      profileImage: profileImage || undefined,
      status: false,
      tournamentName,
      externalForm: true
    };

    try {
      await registerUser(registrationData);
    } catch (error: any) {
      toast.error(error?.message);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const droppedFile = e.dataTransfer.files[0];

    if (droppedFile) {
      if (!validateFileSize(droppedFile.size)) {
        toast.error('Image size must be less than 10MB');
        return;
      }
      setProfileImage(droppedFile);
    }
  };

  const handleArabicFirstNameChange = (e: any) => {
    const value = e.target.value;
    const arabicRegex = /^[\u0600-\u06FF\s]+$/;

    if (value === '' || arabicRegex.test(value)) {
      handleInputChange('arb_first_name', value);
    } else {
      toast.error('Only Arabic text is allowed for Arabic First Name');
    }
  };

  const handleArabicLastNameChange = (e: any) => {
    const value = e.target.value;
    const arabicRegex = /^[\u0600-\u06FF\s]+$/;

    if (value === '' || arabicRegex.test(value)) {
      handleInputChange('arb_last_name', value);
    } else {
      toast.error('Only Arabic text is allowed for Arabic Last Name');
    }
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto w-full max-w-lg space-y-6 overflow-y-scroll rounded-lg bg-white/60 p-8 shadow-lg backdrop-blur-lg"
      style={{ maxHeight: '80vh' }}
    >
      <div className="flex items-center justify-start gap-x-4">
        <Image
          src={Logo}
          alt="Logo"
          className="size-14 md:h-[64px] md:w-[69.814px]"
        />
        <h1 className="mb-1 text-left text-[24px] font-normal text-black">
          Registration Form
        </h1>
      </div>
      <div className="flex flex-col gap-y-2">
        <p className="text-center text-lg text-black">{tournamentName}</p>
        <p className="mb-4 text-center text-sm text-black">{roleCategory}</p>
      </div>
      {fieldNames.includes('First Name') && (
        <div className="relative">
          <Input
            type="text"
            required
            placeholder="First Name"
            value={formData.firstName || ''}
            onChange={(e) => handleInputChange('firstName', e.target.value)}
            className="peer mt-2 text-gray-800"
            onInvalid={(e: React.InvalidEvent<HTMLInputElement>) => {
              e.preventDefault();
              toast.error('First name is required');
            }}
          />
          <p className="mt-1 text-sm text-gray-500">As per QID/Passport</p>
        </div>
      )}
      {fieldNames.includes('Last Name') && (
        <div className="relative">
          <Input
            type="text"
            required
            placeholder="Last Name"
            value={formData.lastName || ''}
            onChange={(e) => handleInputChange('lastName', e.target.value)}
            className="peer mt-2 text-gray-800"
            onInvalid={(e: React.InvalidEvent<HTMLInputElement>) => {
              e.preventDefault();
              toast.error('Last name is required');
            }}
          />
          <p className="mt-1 text-sm text-gray-500">As per QID/Passport</p>
        </div>
      )}
      {fieldNames.includes('Arabic First Name') && (
        <div className="relative">
          <Input
            type="text"
            placeholder="Arabic First Name"
            value={formData.arb_first_name || ''}
            onChange={(e) => handleArabicFirstNameChange(e)}
            className="placeholder-left peer mt-2 text-right text-gray-800"
          />
          <p className="mt-1 text-sm text-gray-500">As per QID/Passport</p>
        </div>
      )}
      {fieldNames.includes('Arabic Last Name') && (
        <div className="relative">
          <Input
            type="text"
            placeholder="Arabic Last Name"
            value={formData.arb_last_name || ''}
            onChange={(e) => handleArabicLastNameChange(e)}
            className="placeholder-left peer mt-2 text-right text-gray-800"
          />
          <p className="mt-1 text-sm text-gray-500">As per QID/Passport</p>
        </div>
      )}
      {fieldNames.includes('Email Address') && (
        <div className="relative">
          <Input
            required
            type="email"
            placeholder="Email Address"
            className="peer mt-2 text-gray-800"
            value={formData.email || ''}
            onChange={(e) =>
              handleInputChange('email', e.target.value.toLowerCase())
            }
          />
        </div>
      )}
      {fieldNames.includes('Phone Number') && (
        <div className="relative">
          <PhoneInput
            country="qa"
            value={formData.phoneNumber || ''}
            excludeCountries={['il']}
            placeholder="Phone Number"
            onChange={(value: string) => {
              handleInputChange('phoneNumber', value);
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
            type="text"
            placeholder="QID No."
            className="peer mt-2 text-gray-800"
          />
        </div>
      )}
      {fieldNames.includes('QID/Passport Number') && (
        <div className="relative">
          <Input
            type="text"
            placeholder="Passport No."
            className="peer mt-2 text-gray-800"
            onChange={(e) => handleInputChange('nationalId', e.target.value)}
            value={formData.nationalId || ''}
          />
        </div>
      )}
      {fieldNames.includes('Sub Role') && (
        <div className="relative">
          <select
            title="subrole"
            className="h-14 w-full rounded-lg border border-gray-300 bg-white px-2 pb-0 pt-3 text-base text-gray-400 shadow-sm transition-colors focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus-visible:outline-none"
            onChange={(e) =>
              handleInputChange('subRoleCategory', e.target.value)
            }
            value={formData.subRoleCategory || ''}
          >
            <option value="" disabled>
              Select SubRole Category
            </option>
            {subRoleCategories.map((subRole) => (
              <option key={subRole.id} value={subRole.id}>
                {subRole.name}
              </option>
            ))}
          </select>
        </div>
      )}
      {fieldNames.includes('Affiliation') && (
        <div className="relative">
          <Input
            type="text"
            placeholder="Affiliation"
            className="peer mt-2 text-gray-800"
            onChange={(e) => handleInputChange('affiliation', e.target.value)}
            value={formData.affiliation || ''}
          />
        </div>
      )}
      {fieldNames.includes('Designation') && (
        <div className="relative">
          <Input
            type="text"
            placeholder="Designation"
            className="peer mt-2 text-gray-800"
            value={formData.designation || ''}
            onChange={(e) => handleInputChange('designation', e.target.value)}
          />
        </div>
      )}
      {fieldNames.includes('Nationality') && (
        <div className="relative w-full">
          <select
            title="Nationality"
            className="h-14 w-full rounded-lg border border-gray-300 bg-white px-2 pb-0 pt-3 text-base text-gray-400 shadow-sm transition-colors focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus-visible:outline-none"
            onChange={(e) => handleInputChange('nationality', e.target.value)}
            value={formData.nationality || ''}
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
            onChange={(e) => handleInputChange('gender', e.target.value)}
            value={formData.gender || ''}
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
      {fieldNames.includes('Profile Image') && (
        <div
          className="mt-4 rounded-lg bg-white p-2"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <label className="block text-sm  text-gray-400">Upload Photo</label>
          <div className="flex items-center justify-center ">
            <div className="text-center">
              <p className="text-black">Drag your .jpg or .png file here</p>
              <p className="text-maroon">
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
                  onChange={handleFileChange}
                />
              </p>
            </div>
          </div>

          {/* Show file name if a file is selected */}
          {profileImage && (
            <div className="mt-2 flex w-full items-start justify-between gap-2 text-sm text-gray-600 ">
              <p>File Selected: {profileImage.name}</p>
              <button
                onClick={handleRemoveImage}
                className="text-sm text-red-500 hover:underline"
              >
                Remove Image
              </button>
            </div>
          )}
        </div>
      )}
      {/* {fieldNames.map((fieldName) => {
        const field = staticFields[fieldName.toLowerCase().replace(/ /g, '')];

        if (!field) return null;

        return (
          <div key={fieldName} className="w-full">
            {field.type === 'text' || field.type === 'email' ? (
              <div className="relative">
                <Input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={
                    formData[fieldName.toLowerCase().replace(/ /g, '')] || ''
                  }
                  onChange={(e) =>
                    handleInputChange(
                      fieldName.toLowerCase().replace(/ /g, ''),
                      e.target.value
                    )
                  }
                  className="peer mt-2 text-gray-800"
                />
                {field.helperText && (
                  <p className="mt-1 text-sm text-gray-500">
                    {field.helperText}
                  </p>
                )}
              </div>
            ) : field.type === 'select' ? (
              <div className="relative">
                <select
                  value={
                    formData[fieldName.toLowerCase().replace(/ /g, '')] || ''
                  }
                  onChange={(e) =>
                    handleInputChange(
                      fieldName.toLowerCase().replace(/ /g, ''),
                      e.target.value
                    )
                  }
                  className="h-14 w-full rounded-lg border border-gray-300 bg-white px-2 pb-0 pt-3 text-base text-gray-400 shadow-sm transition-colors focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus-visible:outline-none"
                >
                  <option value="" disabled>
                    Select {field.label}
                  </option>
                  {field.options?.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}
          </div>
        );
      })} */}
      <Button
        type="submit"
        className="w-full bg-maroon py-3 text-white hover:bg-darkmaroon"
      >
        {isPending ? <ButtonLoader /> : ' Register'}
      </Button>
    </form>
  );
}
