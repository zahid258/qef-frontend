/* eslint-disable max-lines */
'use client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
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
import { countryPhoneNumberLengths } from '@/utils/CountryphoneNumberLength';
import { validateEmail } from '@/utils/validateEmail';
import {
  validateFeiNumber,
  validatePassportNumber
} from '@/utils/validatePassportNo';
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

  const router = useRouter();
  // Get roleCategory from URL on mount
  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const id = queryParams.get('roleCategory');
    setRoleCategoryId(id);
  }, []);

  const { mutateAsync: registerUser, isPending } = useRegisterUser();

  const {
    data: formFieldsData,
    isLoading,
    error
  } = useGetFormFieldsForRoleCategory({
    roleCategoryId: Number(roleCategoryId)
  });

  useEffect(() => {
    if (isLoading) {
      return;
    }

    if (error && !formFieldsData) {
      window.location.replace('/registration-error');
      return;
    }

    if (formFieldsData) {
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

  const fieldNames: string[] = formFieldsData.formFields.map(
    (field) => field.field_name
  );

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

    if (
      fieldNames.includes('First Name') &&
      (!formData.firstName || !formData.firstName.trim())
    ) {
      toast.error('First name is required');
      return;
    }

    if (
      fieldNames.includes('Last Name') &&
      (!formData.lastName || !formData.lastName.trim())
    ) {
      toast.error('Last name is required');
      return;
    }

    if (
      fieldNames.includes('Arabic First Name') &&
      (!formData.arb_first_name || !formData.arb_first_name.trim())
    ) {
      toast.error('Arabic first name is required');
      return;
    }

    if (
      fieldNames.includes('Arabic Last Name') &&
      (!formData.arb_last_name || !formData.arb_last_name.trim())
    ) {
      toast.error('Arabic last name is required');
      return;
    }

    if (fieldNames.includes('Email Address')) {
      if (formData.email) {
        if (!validateEmail(formData.email.trim())) {
          toast.error('Please enter a valid email address');
          return;
        }
      }
    }

    if (fieldNames.includes('Phone Number')) {
      if (!formData.phoneNumber?.trim()) {
        toast.error('Phone number is required');
        return;
      }

      if (formData.phoneNumber.startsWith('974')) {
        if (!validatePhoneNumber(formData.phoneNumber)) {
          toast.error('Please enter a valid phone number');
          return;
        }
      } else {
        const num = String(formData.phoneNumber.trim());
        const checkCountrycode = countryPhoneNumberLengths(num);

        if (checkCountrycode) {
          toast.error(`${checkCountrycode}`);
          return;
        }
      }
    }

    if (fieldNames.includes('QID')) {
      if (!formData.qid || !formData.qid.trim()) {
        toast.error('QID is required');
        return;
      }

      const qidRegex = /^[0-9]{11}$/;

      if (!qidRegex.test(formData.qid.trim())) {
        toast.error('QID must be an 11-digit number');
        return;
      }
    }

    if (fieldNames.includes('Passport Number')) {
      if (!formData.passportNum || !formData.passportNum.trim()) {
        toast.error('Passport number is required');
        return;
      }

      if (!validatePassportNumber(formData.passportNum.trim())) {
        toast.error('Passport number must be 6-9 alphanumeric characters.');
        return;
      }
    }

    if (fieldNames.includes('Sub Role') && !formData.subRoleCategory) {
      toast.error('Sub-role category is required');
      return;
    }

    if (fieldNames.includes('Affiliation')) {
      if (!formData.affiliation || !formData.affiliation.trim()) {
        toast.error('Affiliation is required');
        return;
      }
    }

    if (fieldNames.includes('Designation')) {
      if (!formData.designation || !formData.designation.trim()) {
        toast.error('Designation is required');
        return;
      }
    }

    if (fieldNames.includes('Nationality')) {
      if (!formData.nationality || !formData.nationality.trim()) {
        toast.error('Nationality is required');
        return;
      }
    }

    if (fieldNames.includes('Gender')) {
      if (!formData.gender || !formData.gender.trim()) {
        toast.error('Gender is required');
        return;
      }
    }

    if (fieldNames.includes('FEI Number')) {
      if (!formData.feiNumber || !formData.feiNumber.trim()) {
        toast.error('FEI Number is required');
        return;
      }

      if (!validateFeiNumber(formData.feiNumber.trim())) {
        toast.error(
          'FEI Number must be alphanumeric and contain only letters and numbers.'
        );
        return;
      }
    }

    if (fieldNames.includes('Profile Image') && !profileImage) {
      toast.error('Profile image is required');
      return;
    }

    const registrationData = {
      email: formData.email || '',
      first_name: formData.firstName?.trim(),
      last_name: formData.lastName?.trim(),
      arb_first_name: formData.arb_first_name,
      arb_last_name: formData.arb_last_name,
      phone_number: formData.phoneNumber,
      occupation: formData.designation?.trim(),
      national_id: formData.qid?.trim(),
      passport_number: formData.passportNum?.trim(),
      roleCategoryId: roleCategoryId || '',
      subRoleCategoryId: formData.subRoleCategory || '',
      affiliation: formData.affiliation?.trim() || '',
      nationality: formData.nationality || '',
      gender: formData.gender || '',
      fei_number: formData.feiNumber?.trim() || '',
      profileImage: profileImage || undefined,
      status: false,
      tournamentName,
      externalForm: true
    };

    try {
      const response = await registerUser(registrationData);

      // Access the registration number from the response
      const registrationNumber = response.registrationNumber;

      const queryParams = new URLSearchParams({
        registrationNumber: String(registrationNumber)
      }).toString();

      router.push(`/registration-filled?${queryParams}`);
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
      className="mx-auto w-full max-w-lg space-y-6 overflow-y-scroll rounded-lg bg-white/60 px-3 py-8 shadow-lg backdrop-blur-lg md:px-8"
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
            label="English First Name"
            placeholder="English First Name"
            arabicLabel=".الاسم الأول باللغة الإنجليزية"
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
            label="English Last Name"
            arabicLabel=".اسم العائلة باللغة الإنجليزية "
            placeholder="English Last Name"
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
            required
            label="Arabic First Name"
            arabicLabel=".الاسم الأول باللغة العربية"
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
            label="Arabic Last Name"
            arabicLabel=".اسم العائلة باللغة العربية"
            type="text"
            required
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
            // required
            label="Email Address"
            type="email"
            arabicLabel=".البريد الالكتروني"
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
        <div className="mb-2 rounded-lg bg-white px-3 py-2">
          <label className="flex justify-between text-sm text-gray-500">
            <span>
              Phone Number <span className=" text-red-500">*</span>
            </span>
            <span>.رقم الجوال</span>
          </label>
          <PhoneInput
            country="qa"
            inputProps={{
              name: 'phone',
              required: true
            }}
            value={formData.phoneNumber || ''}
            excludeCountries={['il']}
            placeholder="Phone Number"
            onChange={(value: string) => {
              handleInputChange('phoneNumber', value);
            }}
            inputClass="!w-full !rounded-lg !border-none !bg-white !text-gray-700"
            buttonClass="!bg-white !border-none !rounded-l-lg"
            containerClass="!w-full !rounded-lg"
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
            label="QID No."
            arabicLabel=".رقم البطاقة الشخصية"
            type="text"
            required
            placeholder="QID No."
            className="peer mt-2 text-gray-800"
            value={formData.qid || ''}
            onChange={(e) => handleInputChange('qid', e.target.value)}
            onInvalid={(e: React.InvalidEvent<HTMLInputElement>) => {
              e.preventDefault();
              toast.error('QID is required');
            }}
          />
        </div>
      )}

      {fieldNames.includes('Passport Number') && (
        <div className="relative">
          <Input
            label="Passport No"
            type="text"
            arabicLabel=".رقم الجواز"
            required
            placeholder="Passport No."
            className="peer mt-2 text-gray-800"
            onChange={(e) =>
              handleInputChange('passportNum', e.target.value.toUpperCase())
            }
            value={formData.passportNum || ''}
            onInvalid={(e: React.InvalidEvent<HTMLInputElement>) => {
              e.preventDefault();
              toast.error('Passport number is required');
            }}
          />
        </div>
      )}
      {fieldNames.includes('Sub Role') && (
        <div className="mb-2 rounded-lg bg-white px-3 py-2">
          <label className="flex justify-between text-sm text-gray-500">
            <span>
              Sub-Role Category <span className=" text-red-500">*</span>
            </span>
            <span>.الفئة الفرعية </span>
          </label>
          <select
            title="Sub-Role Category *"
            // required
            className="w-full rounded-lg border border-none bg-white text-gray-700"
            onChange={(e) =>
              handleInputChange('subRoleCategory', e.target.value)
            }
            value={formData.subRoleCategory || ''}
            onInvalid={(e: React.InvalidEvent<HTMLSelectElement>) => {
              e.preventDefault();
              toast.error('Sub role is required');
            }}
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
            label="Affiliation"
            type="text"
            arabicLabel=".جهة العمل"
            required
            placeholder="Affiliation"
            className="peer mt-2 text-gray-800"
            onChange={(e) => handleInputChange('affiliation', e.target.value)}
            value={formData.affiliation || ''}
            onInvalid={(e: React.InvalidEvent<HTMLInputElement>) => {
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
            arabicLabel=".المسمى الوظيفي في البطولة  "
            type="text"
            required
            placeholder="Designation"
            className="peer mt-2 text-gray-800"
            value={formData.designation || ''}
            onChange={(e) => handleInputChange('designation', e.target.value)}
            onInvalid={(e: React.InvalidEvent<HTMLInputElement>) => {
              e.preventDefault();
              toast.error('Designation is required');
            }}
          />
        </div>
      )}
      {fieldNames.includes('Nationality') && (
        <div className="mb-2 rounded-lg bg-white px-3 py-2">
          <label className="flex justify-between text-sm text-gray-500">
            <span>
              Nationality <span className=" text-red-500">*</span>
            </span>
            <span>.الجنسية</span>
          </label>{' '}
          <select
            title="Nationality *"
            // required
            className="w-full rounded-lg border border-none bg-white text-gray-700"
            onChange={(e) => handleInputChange('nationality', e.target.value)}
            value={formData.nationality || ''}
            onInvalid={(e: React.InvalidEvent<HTMLSelectElement>) => {
              e.preventDefault();
              toast.error('Nationality is required');
            }}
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
        <div className="mb-2 rounded-lg bg-white px-3 py-2">
          <label className="flex justify-between text-sm text-gray-500">
            <span>
              Gender <span className=" text-red-500">*</span>
            </span>
            <span>.الجنس</span>
          </label>
          <select
            title="Gender *"
            // required
            className="w-full rounded-lg border border-none bg-white text-gray-700"
            onChange={(e) => handleInputChange('gender', e.target.value)}
            value={formData.gender || ''}
            onInvalid={(e: React.InvalidEvent<HTMLSelectElement>) => {
              e.preventDefault();
              toast.error('Gender is required');
            }}
          >
            <option value="">Select a Gender</option>
            {GENDERS.map((genderOption, index) => (
              <option key={index} value={genderOption.code}>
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
            arabicLabel=".رقم "
            type="text"
            required
            placeholder="ABCD12345"
            className="peer mt-2 text-gray-800"
            value={formData.feiNumber || ''}
            onChange={(e) => handleInputChange('feiNumber', e.target.value)}
            onInvalid={(e: React.InvalidEvent<HTMLInputElement>) => {
              e.preventDefault();
              toast.error('FEI Number is required');
            }}
          />
        </div>
      )}

      {fieldNames.includes('Profile Image') && (
        <div
          className="mt-4 rounded-lg bg-white p-2"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <label className="flex justify-between text-sm text-gray-500">
            <span>
              Upload Photo
              <span className=" text-red-500">*</span>
            </span>
            <span>.صورة شخصية</span>
          </label>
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
                  // required={!profileImage}
                  onChange={handleFileChange}
                />
              </p>
            </div>
          </div>

          {/* Show file name if a file is selected */}
          {profileImage ? (
            <div className="mt-2 flex w-full items-start justify-between gap-2 text-sm text-gray-600">
              <p>File Selected: {profileImage.name}</p>
              <button
                onClick={handleRemoveImage}
                className="text-sm text-red-500 hover:underline"
              >
                Remove Image
              </button>
            </div>
          ) : (
            <label className="flex flex-col  text-sm text-gray-500 ">
              <span>
                Please upload a clear portrait photo that focuses on your face
                only.
              </span>
              <span className="self-end">
                .الرجاء تحميل صورة شخصية واضحة تبرز ملامح الوجه فقط
              </span>
            </label>
          )}
        </div>
      )}
      <Button
        type="submit"
        className="w-full bg-maroon py-3 text-white hover:bg-darkmaroon"
        disabled={isPending}
      >
        {isPending ? <ButtonLoader /> : ' Register'}
      </Button>
    </form>
  );
}
