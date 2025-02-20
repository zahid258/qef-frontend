/* eslint-disable max-lines */
'use client';
import { ChevronDown, ChevronUp, X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import PhoneInput from 'react-phone-input-2';
import { CustomUser } from '@/auth.config';
import ButtonLoader from '@/components/loaders/ButtonLoader';
import DiscardChangesModal from '@/components/modal/discard-changes-modal';
import { validateFileSize } from '@/components/pages/badge-configuration/utils';
import { Input } from '@/components/ui/input';
import { COUNTRIES, GENDERS } from '@/constants/country';
import { useTournament } from '@/context/TournamentContext';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import { cn } from '@/lib/utils';
import ImportSVG from '@/public/import-user.svg';
import ManualSVG from '@/public/profile-add.svg';
import { useGetAccessZones } from '@/react-query/hooks/accessZone/useGetAccessZonesForTournament';
import { useGetFormFieldsForRoleCategory } from '@/react-query/hooks/form/useGetFormByRoleCategoryId';
import { useRegisterUser } from '@/react-query/hooks/form/useRegisterUser';
import { useGetRoleCategories } from '@/react-query/hooks/roleCategories/useAllRoleCategories';
import { useGetSubrolesByRole } from '@/react-query/hooks/roleCategories/useGetSubRoleCategoriesByRoleCategory';
import { getTextColor } from '@/utils/access-zone-Text-color';
import { countryPhoneNumberLengths } from '@/utils/CountryphoneNumberLength';
import TruncatedName from '@/utils/truncatedText';
import { validateEmail } from '@/utils/validateEmail';
import {
  validateFeiNumber,
  validatePassportNumber,
  validateQidNumber
} from '@/utils/validatePassportNo';
import { validatePhoneNumber } from '@/utils/validatePhoneNumber';
import 'react-phone-input-2/lib/style.css';
import { useRegisterUserToUnassignedSubRole } from '@/react-query/hooks/form/useRegisterUserToUnassignedSubrole';

interface UserDetailsProps {
  user?: IUser;
  onClose: () => void;
}

const steps = [
  'Creation Options',
  'Sub-Role Categories',
  'Fill out Individual information'
];

const CreateUserStepper = ({ onClose }: UserDetailsProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedRoleCategory, setSelectedRoleCategory] = useState<string>('');
  const [selectedAccessZones, setSelectedAccessZones] = useState<number[]>([]);
  const [email, setEmail] = useState<string>('');
  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [arabicFirstName, setArabicFirstName] = useState<string>('');
  const [arabicLastName, setArabicLastName] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [designation, setDesignation] = useState<string>('');
  const [subRoleCategory, setSubRoleCategory] = useState<string>('');
  const [nationality, setNationality] = useState<string>('');
  const [gender, setGender] = useState<string>('');
  const [passport, setPassport] = useState<string>('');
  const [qid, setQid] = useState<string>('');
  const [affiliation, setAffiliation] = useState<string>('');
  const [feiNumber, setFeiNumber] = useState<string>('');
  const [profileImage, setProfileImage] = useState<File | undefined>(undefined);
  const [discardModal, setDiscardModal] = useState(false);
  const [openAccessZone, setOpenAccessZone] = useState(false);
  const [selectedRoleItems, setSelectedRoleItems] = useState<number[]>([]);

  const { data: session } = useSession();
  const person = session?.user as CustomUser;
  const token = person?.token;
  const role = person?.role;
  const adminId = role === 'Admin' ? person?.user_id : undefined;

  const { tournamentId } = useTournament();

  const { mutateAsync: registerUserUnassigned } =
    useRegisterUserToUnassignedSubRole();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!firstName?.trim()) {
      toast.error('First name is required');
      return;
    }

    if (!lastName?.trim()) {
      toast.error('Last name is required');
      return;
    }

    try {
      await registerUserUnassigned({
        token,
        userData: {
          first_name: firstName,
          last_name: lastName,
          tournamentId
        }
      });
      toast.success('User registered successfully!');
      onClose();
    } catch (error: any) {
      toast.error(
        error?.message || 'Failed to register user. Please try again.'
      );
    }
  };

  const { data: roleCategories } = useGetRoleCategories({
    token,
    tournamentId: String(tournamentId),
    status: true,
    adminId
  });

  const { data: subroleCategories } = useGetSubrolesByRole({
    token,
    roleId: selectedRoleCategory
  });

  const { data: formFieldsData } = useGetFormFieldsForRoleCategory({
    roleCategoryId: Number(selectedRoleCategory)
  });

  const fieldNames: string[] =
    formFieldsData?.formFields.map((field) => field.field_name) || [];

  const { data: accessZones } = useGetAccessZones({
    tournamentId: String(tournamentId),
    token,
    status: 'active,infinity'
  });

  const router = useRouter();

  const handleImportUsers = () => {
    router.push('/dashboard/users/import');
  };

  const { mutateAsync: registerUser, isPending } = useRegisterUser();

  const handleRoleCategoryChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setSelectedRoleCategory(event.target.value);
  };

  const handleAccessZoneChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const options = event.target.options;
    const selectedValues: number[] = [];

    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        selectedValues.push(Number(options[i].value));
      }
    }

    setSelectedAccessZones(selectedValues);
  };

  const handleCreateUser = async () => {
    // Required field validations
    if (fieldNames.includes('First Name') || role === 'Super Admin') {
      if (!firstName?.trim()) {
        toast.error('First name is required');
        return;
      }
    }

    // Validate Last Name
    if (fieldNames.includes('Last Name') || role === 'Super Admin') {
      if (!lastName?.trim()) {
        toast.error('Last name is required');
        return;
      }
    }

    // Validate Arabic First Name
    // if (fieldNames.includes('Arabic First Name')) {
    //   if (!arabicFirstName?.trim()) {
    //     toast.error('Arabic first name is required');
    //     return;
    //   }
    // }

    // Validate Arabic Last Name
    // if (fieldNames.includes('Arabic Last Name')) {
    //   if (!arabicLastName?.trim()) {
    //     toast.error('Arabic last name is required');
    //     return;
    //   }
    // }

    // Validate Email Address
    if (fieldNames.includes('Email Address') || role === 'Super Admin') {
      if (email?.trim()) {
        if (!validateEmail(email.trim())) {
          toast.error('Please enter a valid email address');
          return;
        }
      }
    }

    // Validate QID
    if (fieldNames.includes('QID') || role === 'Super Admin') {
      if (qid?.trim()) {
        if (!validateQidNumber(qid.trim())) {
          toast.error('QID number must be exactly 11 digits.');
          return;
        }
      }
    }

    // Validate Passport Number
    if (fieldNames.includes('Passport Number') || role === 'Super Admin') {
      if (passport?.trim()) {
        if (!validatePassportNumber(passport.trim())) {
          toast.error('Passport number must be 6-9 alphanumeric characters.');
          return;
        }
      }
    }

    // Validate FEI Number
    if (fieldNames.includes('FEI Number') || role === 'Super Admin') {
      if (feiNumber?.trim()) {
        if (!validateFeiNumber(feiNumber.trim())) {
          toast.error(
            'FEI Number must be alphanumeric and contain only letters and numbers.'
          );
          return;
        }
      }
    }

    // Validate Phone Number
    if (fieldNames.includes('Phone Number') || role === 'Super Admin') {
      if (phoneNumber?.trim()) {
        if (phoneNumber.startsWith('974')) {
          if (!validatePhoneNumber(phoneNumber)) {
            toast.error('Please enter a valid phone number');
            return;
          }
        } else {
          const num = String(phoneNumber.trim());
          const checkCountrycode = countryPhoneNumberLengths(num);

          if (checkCountrycode) {
            toast.error(`${checkCountrycode}`);
            return;
          }
        }
      }
    }

    // Validate Sub Role
    if (fieldNames.includes('Sub Role')) {
      if (!subRoleCategory?.trim()) {
        toast.error('Sub-Role Category is required');
        return;
      }
    }

    // Validate Affiliation
    // if (fieldNames.includes('Affiliation')) {
    //   if (!affiliation?.trim()) {
    //     toast.error('Affiliation is required');
    //     return;
    //   }
    // }

    // Validate Designation
    // if (fieldNames.includes('Designation')) {
    //   if (!designation?.trim()) {
    //     toast.error('Designation is required');
    //     return;
    //   }
    // }

    // Validate Nationality
    // if (fieldNames.includes('Nationality')) {
    //   if (!nationality?.trim()) {
    //     toast.error('Nationality is required');
    //     return;
    //   }
    // }

    // Validate Gender
    // if (fieldNames.includes('Gender')) {
    //   if (!gender?.trim()) {
    //     toast.error('Gender is required');
    //     return;
    //   }
    // }

    // Validate Profile Image
    // if (fieldNames.includes('Profile Image')) {
    //   if (!profileImage) {
    //     toast.error('Profile image is required');
    //     return;
    //   }
    // }

    try {
      await registerUser({
        token,
        email,
        first_name: firstName?.trim(),
        last_name: lastName?.trim(),
        arb_first_name: arabicFirstName,
        arb_last_name: arabicLastName,
        phone_number: phoneNumber,
        occupation: designation?.trim(),
        subRoleCategoryId: subRoleCategory,
        national_id: qid?.trim(),
        passport_number: passport?.trim(),
        affiliation,
        roleCategoryId: selectedRoleCategory,
        profileImage: profileImage || undefined,
        status: role === 'Super Admin' ? true : false,
        tournamentId: String(tournamentId),
        nationality: nationality,
        gender: gender,
        accessZones: selectedRoleItems,
        fei_number: feiNumber?.trim()
        // accessZones: selectedAccessZones
      });
      toast.success('Individual created successfully');
      onClose();
    } catch (error: any) {
      toast.error(error?.message);
    }
  };

  const handleSubRoleCategoryChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setSubRoleCategory(event.target.value);
  };

  const handleDiscardFields = () => {
    onClose();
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

  const handleRemoveImage = () => {
    setProfileImage(undefined);

    const fileInput = document.getElementById('fileInput') as HTMLInputElement;

    if (fileInput) {
      fileInput.value = '';
    }
  };

  const handleArabicFirstNameChange = (e: any) => {
    const value = e.target.value;
    const arabicRegex = /^[\u0600-\u06FF\s]+$/;

    if (value === '' || arabicRegex.test(value)) {
      setArabicFirstName(value);
    } else {
      toast.error('Only Arabic text is allowed for Arabic First Name');
    }
  };

  const handleArabicLastNameChange = (e: any) => {
    const value = e.target.value;
    const arabicRegex = /^[\u0600-\u06FF\s]+$/;

    if (value === '' || arabicRegex.test(value)) {
      setArabicLastName(value);
    } else {
      toast.error('Only Arabic text is allowed for Arabic Last Name');
    }
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="mb-2 text-xl text-gray-800">Create New Individual</h2>
        <button className="focus:outline-none" onClick={onClose}>
          <X className="text-gray-600" />
        </button>
      </div>

      {/* Stepper */}
      <div className="mb-3 flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center">
            <div
              className={cn(
                'flex h-8 min-w-8 items-center justify-center rounded-full',
                index < currentStep
                  ? 'bg-maroon text-white'
                  : currentStep === index
                  ? 'bg-maroon text-white'
                  : 'border border-gray-300 bg-white text-black'
              )}
            >
              {index < currentStep ? (
                <span className="text-sm font-bold">✓</span>
              ) : (
                index + 1
              )}
            </div>
            {/* Show label only for the current step */}
            {currentStep === index && (
              <span className="ml-2 text-xs text-gray-700">{step}</span>
            )}
            {index < steps.length - 1 && (
              <div className="mx-2 w-20 border-t-2 border-maroon" />
            )}
          </div>
        ))}
      </div>

      {/* Step 0: Creation Options */}
      {currentStep === 0 && (
        <div className="flex min-h-[520px] flex-col py-4">
          <p className="mb-3 text-sm text-gray-600">
            Choose how you would like to create the new individual. You can
            either create a individual manually or import individual data from a
            file.
          </p>

          <div className="flex h-full flex-1 flex-col gap-y-3">
            <button
              onClick={() => setCurrentStep(1)}
              className="flex flex-1 flex-col items-center justify-center rounded-lg border border-gray-200 bg-white p-4 hover:bg-gray-100"
            >
              <Image
                src={ManualSVG}
                className="size-16"
                alt="Add Individual Manually"
              />
              <span className="text-gray-700">
                Manually create a new individual
              </span>
            </button>

            <button
              onClick={handleImportUsers}
              className="flex flex-1 flex-col items-center justify-center rounded-lg border border-gray-200 bg-white p-4 hover:bg-gray-100"
            >
              <Image src={ImportSVG} className="size-16" alt="Import People" />
              <span className="text-gray-700">Import People</span>
            </button>
          </div>

          <button
            className="hover:bg-maroon-dark mt-6 w-full rounded-lg bg-maroon py-2 text-white"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      )}

      {/* Step 1: Role Categories */}
      {currentStep === 1 && (
        <div className="flex min-h-[520px] flex-col">
          <p className="mb-3 text-sm text-gray-600">
            Select the appropriate role categories for this individual. Role
            categories determine the individual&apos;s permissions and access
            levels within the system.
          </p>

          <div className="flex-grow">
            <div className="mb-4 rounded-lg bg-white px-4 py-2">
              <label className="block text-sm text-gray-500">
                Role Category
              </label>
              <select
                className="w-full rounded-lg border border-none bg-white text-gray-700"
                onChange={handleRoleCategoryChange}
                value={selectedRoleCategory}
              >
                <option value="">Select a role category</option>
                {roleCategories?.data?.map((category) => (
                  <option
                    key={category.role_category_id}
                    value={category.role_category_id}
                  >
                    {category.eng_name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-2">
              <Input
                label="English First Name"
                type="text"
                required
                placeholder="Demetria"
                className="w-full rounded-lg border border-gray-300 text-gray-700"
                onChange={(e) => setFirstName(e.target.value)}
                onInvalid={(e: React.InvalidEvent<HTMLInputElement>) => {
                  e.preventDefault();
                  toast.error('First name is required');
                }}
              />
              <p className="text-xs text-gray-800">As per QID/Passport</p>
            </div>

            <div className="mb-2">
              <Input
                label="English Last Name"
                type="text"
                required
                placeholder="Virgoe"
                className="w-full rounded-lg border border-gray-300 text-gray-700"
                onChange={(e) => setLastName(e.target.value)}
                onInvalid={(e: React.InvalidEvent<HTMLInputElement>) => {
                  e.preventDefault();
                  toast.error('Last name is required');
                }}
              />
              <p className="text-xs text-gray-800">As per QID/Passport</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-auto flex justify-between">
            <button
              className="w-1/3 rounded-lg border border-gray-300 bg-gray-100 py-2 text-gray-600"
              onClick={(e) => {
                e.preventDefault();
                setDiscardModal(true);
              }}
            >
              Discard
            </button>
            <button
              className="mx-2 w-1/3 rounded-lg border border-gray-300 bg-gray-100 py-2 text-gray-600"
              onClick={() => setCurrentStep(0)}
            >
              Back
            </button>

            {/* Conditional Next or Submit Button */}
            {selectedRoleCategory ? (
              <button
                className="w-1/3 rounded-lg bg-maroon py-2 text-white"
                onClick={() => {
                  if (!firstName?.trim()) {
                    toast.error('First name is required');
                    return;
                  }

                  if (!lastName?.trim()) {
                    toast.error('Last name is required');
                    return;
                  }

                  if (!selectedRoleCategory) {
                    toast.error(
                      'Please select a role category before proceeding next.'
                    );
                    return;
                  }

                  // Move to the next step if all validations pass
                  setCurrentStep(2);
                }}
              >
                Next
              </button>
            ) : (
              <button
                className="w-1/3 rounded-lg bg-maroon py-2 text-white"
                onClick={handleSubmit}
              >
                Submit
              </button>
            )}
          </div>
        </div>
      )}

      {/* Step 2: User Information */}
      {currentStep === 2 && (
        <div className="flex h-[520px] flex-col overflow-hidden">
          <div className="no-scrollbar flex-grow overflow-y-auto">
            {/* Check if there are any fields to display */}
            {fieldNames.length > 0 || role === 'Super Admin' ? (
              <>
                <p className="mb-3 text-sm text-gray-600">
                  Please fill in the individual&apos;s personal information
                  accurately. Ensure all required fields are completed with the
                  correct details.
                </p>

                {/* Form Fields */}
                {(role === 'Super Admin' ||
                  fieldNames.includes('First Name')) && (
                  <div className="mb-2">
                    <Input
                      label="English First Name"
                      type="text"
                      required
                      value={firstName}
                      className="w-full rounded-lg border border-gray-300 text-gray-700"
                      readOnly
                      onChange={(e) => setFirstName(e.target.value)}
                      onInvalid={(e: React.InvalidEvent<HTMLInputElement>) => {
                        e.preventDefault();
                        toast.error('First name is required');
                      }}
                    />
                    <p className="text-xs text-gray-800">As per QID/Passport</p>
                  </div>
                )}

                {(role === 'Super Admin' ||
                  fieldNames.includes('Last Name')) && (
                  <div className="mb-2">
                    <Input
                      label="English Last Name"
                      type="text"
                      required
                      value={lastName}
                      className="w-full rounded-lg border border-gray-300 text-gray-700"
                      readOnly
                      onChange={(e) => setLastName(e.target.value)}
                      onInvalid={(e: React.InvalidEvent<HTMLInputElement>) => {
                        e.preventDefault();
                        toast.error('Last name is required');
                      }}
                    />
                    <p className="text-xs text-gray-800">As per QID/Passport</p>
                  </div>
                )}

                {(role === 'Super Admin' ||
                  fieldNames.includes('Arabic First Name')) && (
                  <div className="relative">
                    <Input
                      label="Arabic First Name"
                      type="text"
                      // required
                      placeholder="Arabic First Name"
                      value={arabicFirstName || ''}
                      onChange={(e) => handleArabicFirstNameChange(e)}
                      className="placeholder-left peer mt-2 text-right text-gray-800"
                      onInvalid={(e: React.InvalidEvent<HTMLInputElement>) => {
                        e.preventDefault();
                        toast.error('Arabic first name is required');
                      }}
                    />
                    <p className="mt-1 text-sm text-gray-800">
                      As per QID/Passport
                    </p>
                  </div>
                )}

                {(role === 'Super Admin' ||
                  fieldNames.includes('Arabic Last Name')) && (
                  <div className="relative">
                    <Input
                      label="Arabic Last Name"
                      type="text"
                      // required
                      placeholder="Arabic Last Name"
                      value={arabicLastName || ''}
                      onChange={(e) => handleArabicLastNameChange(e)}
                      className="placeholder-left peer mt-2 text-right text-gray-800"
                      onInvalid={(e: React.InvalidEvent<HTMLInputElement>) => {
                        e.preventDefault();
                        toast.error('Arabic last name is required');
                      }}
                    />
                    <p className="mt-1 text-sm text-gray-800">
                      As per QID/Passport
                    </p>
                  </div>
                )}

                {(role === 'Super Admin' ||
                  fieldNames.includes('Email Address')) && (
                  <div className="mb-2">
                    <Input
                      label="Email Address"
                      type="email"
                      // required
                      value={email.toLowerCase()}
                      placeholder="dvirgoe@novalabs-qa.com"
                      className="border-gray w-full rounded-lg border text-gray-700"
                      onChange={(e) => setEmail(e.target.value.toLowerCase())}
                      // onInvalid={(e: React.InvalidEvent<HTMLInputElement>) => {
                      //   e.preventDefault();
                      //   toast.error('Email address is required');
                      // }}
                    />
                  </div>
                )}

                {/* Assign Access Zone to user */}
                <div className="relative mb-4 rounded-lg bg-white px-4 py-2">
                  <label className="block text-sm text-gray-500">
                    Access Zones
                  </label>
                  <div className=" flex items-start justify-between gap-2">
                    <div className="selectscroll flex max-h-[100px]  flex-wrap gap-2  overflow-y-auto">
                      {selectedRoleItems
                        .filter(
                          (selectedItem) =>
                            accessZones?.accessZones?.some(
                              (zone) => zone.zone_id === selectedItem
                            )
                        )
                        .map((selectedItem) => {
                          const matchedZone = accessZones?.accessZones?.find(
                            (zone) => zone.zone_id === selectedItem
                          );

                          if (matchedZone) {
                            return (
                              <span
                                key={matchedZone.zone_id}
                                className="relative cursor-pointer whitespace-nowrap text-center text-xs"
                                style={{
                                  backgroundColor:
                                    matchedZone.access_zone_color || '#FFFFFF',
                                  color: getTextColor(
                                    String(
                                      matchedZone.access_zone_color || '#FFFFFF'
                                    )
                                  ),
                                  padding: '4px 8px',
                                  borderRadius: '4px',
                                  border: '1px solid #ccc',
                                  display: 'inline-block',
                                  width: 120
                                }}
                                onClick={() => {
                                  setSelectedRoleItems((prev) =>
                                    prev.filter(
                                      (id) => id !== matchedZone.zone_id
                                    )
                                  );
                                }}
                              >
                                <TruncatedName name={matchedZone.name} />
                                <span
                                  className=" absolute right-1 top-1 cursor-pointer text-red-500"
                                  style={{ fontSize: '12px' }}
                                  onClick={() => {
                                    setSelectedRoleItems((prev) =>
                                      prev.filter(
                                        (id) => id !== matchedZone.zone_id
                                      )
                                    );
                                  }}
                                >
                                  ✖
                                </span>
                              </span>
                            );
                          }
                          return null;
                        })}
                    </div>
                    <button
                      className="inline-flex items-center  text-lg font-medium text-gray-700"
                      onClick={(e) => {
                        e.preventDefault();
                        setOpenAccessZone(!openAccessZone);
                      }}
                    >
                      {openAccessZone ? (
                        <ChevronUp className="ml-2 h-6 w-6" />
                      ) : (
                        <ChevronDown className="ml-2 h-6 w-6" />
                      )}
                    </button>
                  </div>
                  {openAccessZone && (
                    <div className="absolute left-0 right-0 top-[110%]  z-40   overflow-hidden rounded-lg ">
                      <select
                        className="selectscroll w-full border bg-white px-4 py-2 text-gray-700 outline-none"
                        multiple
                        onChange={handleAccessZoneChange}
                        value={selectedAccessZones.map(String)}
                      >
                        {accessZones?.accessZones?.map((zone) => (
                          <option
                            className="relative my-2 w-full rounded px-2 py-1"
                            key={zone.zone_id}
                            value={zone.zone_id}
                            style={{
                              backgroundColor:
                                zone.access_zone_color || '#FFFFFF',
                              color: getTextColor(
                                String(zone.access_zone_color || '#FFFFFF')
                              ),
                              border: '1px solid #ccc'
                            }}
                            onClick={() => {
                              setSelectedRoleItems((prev) =>
                                prev.includes(zone.zone_id)
                                  ? prev.filter((id) => id !== zone.zone_id)
                                  : [...prev, Number(zone.zone_id)]
                              );
                            }}
                          >
                            {zone.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                {(role === 'Super Admin' ||
                  fieldNames.includes('Phone Number')) && (
                  <div className="mb-2 rounded-lg bg-white px-3 py-2">
                    <label className="block text-sm text-gray-500">
                      Phone Number
                    </label>
                    <PhoneInput
                      country="qa"
                      inputProps={{
                        name: 'phone',
                        required: true
                      }}
                      placeholder="Phone Number *"
                      excludeCountries={['il']}
                      onChange={(value: string) => {
                        setPhoneNumber(value);
                      }}
                      inputClass="!h-10 !w-full !rounded-lg !border !border-none !bg-white !text-gray-700"
                      buttonClass="!bg-white !border-none !rounded-lg"
                      containerClass="!rounded-lg"
                      dropdownStyle={{
                        backgroundColor: 'white',
                        color: 'black'
                      }}
                    />
                  </div>
                )}

                {(role === 'Super Admin' ||
                  fieldNames.includes('Sub Role')) && (
                  <div className="mb-2 rounded-lg bg-white px-3 py-2">
                    <label className="block text-sm text-gray-500">
                      Sub-Role Category *
                    </label>
                    <select
                      className="w-full rounded-lg border border-none bg-white text-gray-700"
                      value={subRoleCategory}
                      onChange={handleSubRoleCategoryChange}
                      required
                    >
                      <option value="">Select a sub-role category</option>
                      {subroleCategories?.data?.map((subrole) => (
                        <option
                          key={subrole.sub_role_category_id}
                          value={subrole.sub_role_category_id}
                        >
                          {subrole.eng_name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {(role === 'Super Admin' || fieldNames.includes('QID')) && (
                  <div className="mb-2">
                    <Input
                      label="QID No."
                      type="text"
                      placeholder="00123456789"
                      // required
                      value={qid}
                      className="w-full rounded-lg border border-gray-300 text-gray-700"
                      onChange={(e) => setQid(e.target.value.toUpperCase())}
                    />
                  </div>
                )}

                {(role === 'Super Admin' ||
                  fieldNames.includes('Passport Number')) && (
                  <div className="mb-2">
                    <Input
                      label="Passport No"
                      type="text"
                      placeholder="G61E74U52"
                      // required
                      value={passport}
                      className="w-full rounded-lg border border-gray-300 text-gray-700"
                      onChange={(e) =>
                        setPassport(e.target.value.toUpperCase())
                      }
                    />
                  </div>
                )}

                {(role === 'Super Admin' ||
                  fieldNames.includes('Affiliation')) && (
                  <div className="mb-2">
                    <Input
                      label="Affiliation"
                      type="text"
                      placeholder="NovaLabs"
                      // required
                      className="w-full rounded-lg border border-gray-300 text-gray-700"
                      onChange={(e) => setAffiliation(e.target.value)}
                    />
                  </div>
                )}
                {(role === 'Super Admin' ||
                  fieldNames.includes('Designation')) && (
                  <div className="mb-2">
                    <Input
                      label="Designation"
                      type="text"
                      placeholder="Senior IT Technician"
                      // required
                      className="w-full rounded-lg border border-gray-300 text-gray-700"
                      onChange={(e) => setDesignation(e.target.value)}
                    />
                  </div>
                )}
                {(role === 'Super Admin' ||
                  fieldNames.includes('Nationality')) && (
                  <div className="mb-2 rounded-lg bg-white px-3 py-2">
                    <label className="block text-sm text-gray-500">
                      Nationality
                    </label>
                    <select
                      title="Nationality"
                      required
                      className="w-full rounded-lg border border-none bg-white text-gray-700"
                      onChange={(e) => setNationality(e.target.value)}
                      value={nationality || ''}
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

                {(role === 'Super Admin' || fieldNames.includes('Gender')) && (
                  <div className="mb-2 rounded-lg bg-white px-3 py-2">
                    <label className="block text-sm text-gray-500">
                      Gender
                    </label>
                    <select
                      title="Gender"
                      required
                      className="w-full rounded-lg border border-none bg-white text-gray-700"
                      onChange={(e) => setGender(e.target.value)}
                      value={gender || ''}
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

                {(role === 'Super Admin' ||
                  fieldNames.includes('FEI Number')) && (
                  <div className="mb-2">
                    <Input
                      label="FEI Number"
                      type="text"
                      placeholder="ABCD12345"
                      value={feiNumber}
                      className="w-full rounded-lg border border-gray-300 text-gray-700"
                      onChange={(e) =>
                        setFeiNumber(e.target.value.toUpperCase())
                      }
                    />
                  </div>
                )}

                <div className="mt-4">
                  <label className="block text-sm font-semibold text-gray-700">
                    Upload Photo
                  </label>
                  <div
                    className="flex items-center justify-center rounded-lg border-2 border-dashed p-4"
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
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
                          required={!profileImage}
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;

                            if (!validateFileSize(file.size)) {
                              toast.error('Image size must be less than 10MB');
                              e.target.value = '';
                              return;
                            }
                            handleFileChange(e);
                          }}
                        />
                      </p>
                    </div>
                  </div>

                  {/* Show file name if a file is selected */}
                  {profileImage ? (
                    <div className="mt-2 flex w-full justify-between text-sm text-gray-600 ">
                      <p>File Selected: {profileImage.name}</p>
                      <button
                        onClick={handleRemoveImage}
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
              </>
            ) : (
              <p className="text-center text-gray-600">
                Please create a registration form for this role category. Then
                you are able to create individual in this role category.
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-4 flex justify-between">
            <button
              className="w-1/3 rounded-lg border border-gray-300 bg-gray-100 py-2 text-gray-600"
              onClick={() => {
                setDiscardModal(true);
              }}
            >
              Discard
            </button>
            <button
              className="mx-2 w-1/3 rounded-lg border border-gray-300 bg-gray-100 py-2 text-gray-600"
              onClick={() => setCurrentStep(1)}
            >
              Back
            </button>
            <button
              className="w-1/3 rounded-lg bg-maroon py-2 text-white"
              onClick={handleCreateUser}
              disabled={isPending}
            >
              {isPending ? <ButtonLoader /> : 'Create'}
            </button>
          </div>
        </div>
      )}
      <DiscardChangesModal
        entityName="Create People"
        closeModal={() => setDiscardModal(false)}
        isModalOpen={discardModal}
        handleDiscard={handleDiscardFields}
      />
    </div>
  );
};

export default CreateUserStepper;
