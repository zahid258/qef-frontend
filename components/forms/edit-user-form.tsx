/* eslint-disable max-lines */
'use client';
import { ChevronDown, ChevronUp, X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import PhoneInput from 'react-phone-input-2';
import { CustomUser } from '@/auth.config';
import DiscardChangesModal from '@/components/modal/discard-changes-modal';
import SaveChangesModal from '@/components/modal/save-changes-modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { COUNTRIES, GENDERS } from '@/constants/country';
import { useTournament } from '@/context/TournamentContext';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import { useGetAccessZones } from '@/react-query/hooks/accessZone/useGetAccessZonesForTournament';
import { useGetFormFieldsForRoleCategory } from '@/react-query/hooks/form/useGetFormByRoleCategoryId';
import { useGetRoleCategories } from '@/react-query/hooks/roleCategories/useAllRoleCategories';
import { useGetSubrolesByRole } from '@/react-query/hooks/roleCategories/useGetSubRoleCategoriesByRoleCategory';
import { useUpdateUserProfile } from '@/react-query/hooks/users/useUpdateUserProfile';
import { getTextColor } from '@/utils/access-zone-Text-color';
import { countryPhoneNumberLengths } from '@/utils/CountryphoneNumberLength';
import TruncatedName from '@/utils/truncatedText';
import { validateEmail } from '@/utils/validateEmail';
import {
  validateFeiNumber,
  validatePassportNumber
} from '@/utils/validatePassportNo';
import { validatePhoneNumber } from '@/utils/validatePhoneNumber';
import 'react-phone-input-2/lib/style.css';
import ButtonLoader from '../loaders/ButtonLoader';
import { validateFileSize } from '../pages/badge-configuration/utils';

interface EditUserFormProps {
  user: any;
  onClose: () => void;
  onUpdate?: (updatedUser: IUser) => void;
}

const EditUserForm: React.FC<EditUserFormProps> = ({ user, onClose }) => {
  const [formData, setFormData] = useState<IUser>(user);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [isDiscardModalOpen, setIsDiscardModalOpen] = useState(false);
  const [profileImage, setProfileImage] = useState<File | undefined>(undefined);
  const [selectedRoleCategory, setSelectedRoleCategory] = useState<string>('');
  const [subRoleCategory, setSubRoleCategory] = useState<string>('');
  const [initialUserData] = useState<IUser>(user);
  const [selectedAccessZones, setSelectedAccessZones] = useState<number[]>([]);
  const [openAccessZone, setOpenAccessZone] = useState(false);
  const [selectedRoleItems, setSelectedRoleItems] = useState([]);
  const [removeImage, setRemoveImage] = useState(false);

  const { data: session } = useSession();
  const person = session?.user as CustomUser;
  const token = person?.token;
  const role = person?.role;
  const adminId = role === 'Admin' ? person?.user_id : undefined;

  const { tournamentId } = useTournament();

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

  const { mutateAsync: updateUserProfile, isPending: isUpdating } =
    useUpdateUserProfile(token);

  const { data: formFieldsData } = useGetFormFieldsForRoleCategory({
    roleCategoryId: Number(selectedRoleCategory)
  });

  const fieldNames: string[] =
    formFieldsData?.formFields.map((field) => field.field_name) || [];

  const handleInputChange = (field: keyof IUser, value: any) => {
    setFormData((prevData) => ({ ...prevData, [field]: value }));
  };

  useEffect(() => {
    setSelectedRoleCategory(user.roleCategoryId);
    setSubRoleCategory(user.subRoleCategoryId);
  }, [user]);

  useEffect(() => {
    if (user?.assignAccessZones) {
      const zoneIds = user.assignAccessZones.map(
        (zone: { zone_id: any }) => zone.zone_id
      );
      setSelectedRoleItems(zoneIds);
    }
  }, [user]);

  const handleSaveClick = () => {
    setIsSaveModalOpen(true);
  };

  const handleDiscardClick = () => {
    if (!isFormEmpty()) {
      setIsDiscardModalOpen(true);
    }
  };

  const { data: accessZones } = useGetAccessZones({
    tournamentId: String(tournamentId),
    token,
    status: 'active,infinity'
  });

  const handleDiscard = () => {
    setIsDiscardModalOpen(false);
    setFormData(initialUserData);
    onClose();
  };

  const handleSave = async () => {
    setIsSubmitting(true);
    setIsSaveModalOpen(false);

    // First Name validation
    if (fieldNames.includes('First Name')) {
      if (!formData.firstName?.trim()) {
        toast.error('First Name is required');
        setIsSubmitting(false);
        return;
      }
    }

    // Last Name validation
    if (fieldNames.includes('Last Name')) {
      if (!formData.lastName?.trim()) {
        toast.error('Last Name is required');
        setIsSubmitting(false);
        return;
      }
    }

    // Arabic First Name validation
    // if (fieldNames.includes('Arabic First Name')) {
    //   if (!formData.arbFirstName?.trim()) {
    //     toast.error('Arabic First Name is required');
    //     setIsSubmitting(false);
    //     return;
    //   }
    // }

    // Arabic Last Name validation
    // if (fieldNames.includes('Arabic Last Name')) {
    //   if (!formData.arbLastName?.trim()) {
    //     toast.error('Arabic Last Name is required');
    //     setIsSubmitting(false);
    //     return;
    //   }
    // }

    // Email Address validation
    if (fieldNames.includes('Email Address') || role === 'Super Admin') {
      if (formData.email) {
        if (!validateEmail(formData.email.trim())) {
          toast.error('Invalid email address.');
          setIsSubmitting(false);
          return;
        }
      }
    }

    // Phone Number validation
    if (fieldNames.includes('Phone Number') || role === 'Super Admin') {
      if (formData.phoneNumber?.trim()) {
        if (formData.phoneNumber.startsWith('974')) {
          if (!validatePhoneNumber(formData.phoneNumber)) {
            toast.error('Please enter a valid phone number');
            setIsSubmitting(false);
            return;
          }
        } else {
          const num = String(formData.phoneNumber.trim());
          const checkCountrycode = countryPhoneNumberLengths(num);

          if (checkCountrycode) {
            toast.error(`${checkCountrycode}`);
            setIsSubmitting(false);
            return;
          }
        }
      }
    }

    // QID validation
    if (fieldNames.includes('QID') || role === 'Super Admin') {
      if (formData.qid?.trim()) {
        const qidRegex = /^[0-9]{11}$/;

        if (!qidRegex.test(formData.qid.trim())) {
          toast.error('QID must be an 11-digit number');
          setIsSubmitting(false);
          return;
        }
      }
    }

    // Passport Number validation
    if (fieldNames.includes('Passport Number') || role === 'Super Admin') {
      if (formData.passportNumber?.trim()) {
        if (!validatePassportNumber(formData.passportNumber.trim())) {
          toast.error('Passport number must be 6-9 alphanumeric characters.');
          setIsSubmitting(false);
          return;
        }
      }
    }

    // Sub Role validation
    if (fieldNames.includes('Sub Role')) {
      if (!formData.subRoleCategory?.trim()) {
        toast.error('Sub-role category is required');
        setIsSubmitting(false);
        return;
      }
    }

    // FEI Number validation
    if (fieldNames.includes('FEI Number') || role === 'Super Admin') {
      if (formData.feiNumber?.trim()) {
        if (!validateFeiNumber(formData.feiNumber.trim())) {
          toast.error(
            'FEI Number must be alphanumeric and contain only letters and numbers.'
          );
          setIsSubmitting(false);
          return;
        }
      }
    }

    // Affiliation validation
    // if (fieldNames.includes('Affiliation')) {
    //   if (!formData.affiliation?.trim()) {
    //     toast.error('Affiliation is required');
    //     setIsSubmitting(false);
    //     return;
    //   }
    // }

    // Designation validation
    // if (fieldNames.includes('Designation')) {
    //   if (!formData.designation?.trim()) {
    //     toast.error('Designation is required');
    //     setIsSubmitting(false);
    //     return;
    //   }
    // }

    // Nationality validation
    // if (fieldNames.includes('Nationality')) {
    //   if (!formData.nationality?.trim()) {
    //     toast.error('Nationality is required');
    //     setIsSubmitting(false);
    //     return;
    //   }
    // }

    // Gender validation
    // if (fieldNames.includes('Gender')) {
    //   if (!formData.gender?.trim()) {
    //     toast.error('Gender is required');
    //     setIsSubmitting(false);
    //     return;
    //   }
    // }

    // Profile Image validation
    // if (fieldNames.includes('Profile Image')) {
    //   if (!profileImage && !user?.profileImage) {
    //     toast.error('Profile image is required');
    //     setIsSubmitting(false);
    //     return;
    //   }
    // }

    const formDataPayload: any = {
      email: formData.email || '',
      first_name: formData.firstName || '',
      last_name: formData.lastName || '',
      arb_first_name: formData.arbFirstName || '',
      arb_last_name: formData.arbLastName || '',
      phone_number: formData.phoneNumber || '',
      designation: formData.designation || '',
      national_id: formData.qid || '',
      passport_number: formData.passportNumber || '',
      nationality: formData.nationality || '',
      gender: formData.gender || '',
      affiliation: formData.affiliation || '',
      roleCategoryId: selectedRoleCategory || '',
      subRoleCategoryId: subRoleCategory || '',
      perviousSubCategoryId: user.subRoleCategoryId,
      collected: user.collected,
      fei_number: formData.feiNumber,
      profileImage,
      // accessZones: selectedAccessZones
      accessZones: selectedRoleItems,
      role: role,
      tournamentId: String(tournamentId),
      removeImage
    };

    try {
      await updateUserProfile({
        userId: user.userId,
        ...formDataPayload
      });
      toast.success('Individual updated successfully.');
      onClose();
    } catch (error: any) {
      toast.error(error?.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRoleCategoryChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setSelectedRoleCategory(event.target.value);
  };

  const handleSubRoleCategoryChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setSubRoleCategory(event.target.value);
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files ? e.target.files[0] : undefined;

    if (file && !validateFileSize(file.size)) {
      toast.error('Image size must be less than 10MB');
      e.target.value = '';
      return;
    }

    setProfileImage(file);
    setRemoveImage(false);
  };

  const handleRemoveImage = () => {
    setProfileImage(undefined);

    const fileInput = document.getElementById('fileInput') as HTMLInputElement;

    if (fileInput) {
      fileInput.value = '';
    }
  };

  const isFormEmpty = (): boolean => {
    const {
      firstName,
      lastName,
      email,
      phoneNumber,
      designation,
      passportNumber,
      affiliation
    } = formData;
    return (
      !firstName &&
      !lastName &&
      !email &&
      !phoneNumber &&
      !designation &&
      !passportNumber &&
      !affiliation
    );
  };

  const handleArabicFirstNameChange = (e: any) => {
    const value = e.target.value;
    const arabicRegex = /^[\u0600-\u06FF\s]+$/;

    if (value === '' || arabicRegex.test(value)) {
      handleInputChange('arbFirstName', value);
    } else {
      toast.error('Only Arabic text is allowed for Arabic First Name');
    }
  };

  const handleArabicLastNameChange = (e: any) => {
    const value = e.target.value;
    const arabicRegex = /^[\u0600-\u06FF\s]+$/;

    if (value === '' || arabicRegex.test(value)) {
      handleInputChange('arbLastName', value);
    } else {
      toast.error('Only Arabic text is allowed for Arabic Last Name');
    }
  };

  return (
    <div className="h-[92vh] w-full overflow-y-auto">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between pb-3">
        <h2 className="text-xl font-semibold text-gray-800">
          Edit Individual Details
        </h2>
        <button className="focus:outline-none" onClick={onClose}>
          <X className="text-gray-600" />
        </button>
      </div>

      <div className="rounded-lgshadow-lg">
        <form className="space-y-4">
          {/* Role category drop down */}
          <div className="flex-grow">
            <div className="mb-4 rounded-lg bg-white px-4 py-2">
              <label className="block text-sm text-gray-500">
                Role Category
              </label>
              <select
                className="w-full rounded-lg border border-none bg-white text-gray-700"
                onChange={handleRoleCategoryChange}
                value={selectedRoleCategory} // Bind to state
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
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* English First Name */}
            <div className="relative">
              <Input
                label="English First Name"
                type="text"
                required
                placeholder="First Name"
                value={formData.firstName || ''}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                className="text-gray-800"
                onInvalid={(e: React.InvalidEvent<HTMLInputElement>) => {
                  e.preventDefault();
                  toast.error('First name is required');
                }}
              />
              <p className="mt-1 text-xs text-gray-500">As per QID/Passport</p>
            </div>

            {/* English Last Name */}
            <div className="relative">
              <Input
                label="English Last Name"
                type="text"
                required
                placeholder="Last Name"
                value={formData.lastName || ''}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                className="text-gray-800"
                onInvalid={(e: React.InvalidEvent<HTMLInputElement>) => {
                  e.preventDefault();
                  toast.error('Last name is required');
                }}
              />
              <p className="mt-1 text-xs text-gray-500">As per QID/Passport</p>
            </div>
          </div>

          {/* Arabic First Name */}
          {(role === 'Super Admin' ||
            fieldNames.includes('Arabic First Name')) && (
            <div className="relative">
              <Input
                label="Arabic First Name"
                type="text"
                // required
                placeholder="Arabic First Name"
                value={formData.arbFirstName || ''}
                onChange={(e) => handleArabicFirstNameChange(e)}
                className="placeholder-left peer mt-2 text-right text-gray-800"
                onInvalid={(e: React.InvalidEvent<HTMLInputElement>) => {
                  e.preventDefault();
                  toast.error('Arabic first name is required');
                }}
              />
              <p className="mt-1 text-sm text-gray-500">As per QID/Passport</p>
            </div>
          )}

          {/* Arabic Last Name */}
          {(role === 'Super Admin' ||
            fieldNames.includes('Arabic Last Name')) && (
            <div className="relative">
              <Input
                label="Arabic Last Name"
                type="text"
                // required
                placeholder="Arabic Last Name"
                value={formData.arbLastName || ''}
                onChange={(e) => handleArabicLastNameChange(e)}
                className="placeholder-left peer mt-2 text-right text-gray-800"
                onInvalid={(e: React.InvalidEvent<HTMLInputElement>) => {
                  e.preventDefault();
                  toast.error('Arabic last name is required');
                }}
              />
              <p className="mt-1 text-sm text-gray-500">As per QID/Passport</p>
            </div>
          )}

          {/* Email Address */}
          {(role === 'Super Admin' || fieldNames.includes('Email Address')) && (
            <div className="relative">
              <Input
                label="Email Address"
                type="email"
                // required
                placeholder="Email Address"
                value={formData.email || ''}
                onChange={(e) =>
                  handleInputChange('email', e.target.value.toLowerCase())
                }
                className="text-gray-800"
                onInvalid={(e: React.InvalidEvent<HTMLInputElement>) => {
                  e.preventDefault();
                  toast.error('Email address is required');
                }}
              />
            </div>
          )}

          {/* Assign Access Zone to user */}
          <div className="relative mb-4 rounded-lg bg-white px-4 py-2">
            <label className="block text-sm text-gray-500">Access Zones</label>
            <div className="flex items-start justify-between gap-2">
              <div className="selectscroll flex max-h-[100px] flex-wrap gap-2 overflow-y-auto">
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

                    if (!matchedZone) return null;

                    const isDisabled = matchedZone?.status === 'in-active';
                    const displayName = isDisabled
                      ? `${matchedZone.name} (Disabled)`
                      : matchedZone.name;

                    return (
                      <span
                        key={matchedZone.zone_id}
                        className="relative cursor-pointer whitespace-nowrap text-center text-xs"
                        style={{
                          backgroundColor: isDisabled
                            ? '#DDD'
                            : matchedZone.access_zone_color || '#FFFFFF',
                          color: isDisabled
                            ? '#666'
                            : getTextColor(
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
                      >
                        <TruncatedName name={displayName} />
                        <span
                          className="absolute right-1 top-1 cursor-pointer text-red-500"
                          style={{ fontSize: '12px' }}
                          onClick={() => {
                            setSelectedRoleItems((prev) =>
                              prev.filter((id) => id !== matchedZone.zone_id)
                            );
                          }}
                        >
                          ✖
                        </span>
                      </span>
                    );
                  })}
              </div>
              <button
                className="inline-flex items-center text-lg font-medium text-gray-700"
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
              <div className="absolute left-0 right-0 top-[110%] z-40 overflow-hidden rounded-lg">
                <select
                  className="selectscroll w-full border bg-white px-4 py-2 text-gray-700 outline-none"
                  multiple
                  onChange={handleAccessZoneChange}
                  value={selectedAccessZones.map(String)}
                >
                  {accessZones?.accessZones
                    ?.filter((zone) => zone.status !== 'in-active')
                    .map((zone) => (
                      <option
                        className="relative my-2 w-full rounded px-2 py-1"
                        key={zone.zone_id}
                        value={zone.zone_id}
                        style={{
                          backgroundColor: zone.access_zone_color || '#FFFFFF',
                          color: getTextColor(
                            String(zone.access_zone_color || '#FFFFFF')
                          ),
                          border: '1px solid #ccc'
                        }}
                        onClick={() => {
                          setSelectedRoleItems((prev: any) => {
                            const exists = prev.some(
                              (prevItem: any) => prevItem === zone.zone_id
                            );
                            return exists
                              ? prev.filter(
                                  (prevItem: any) => prevItem !== zone.zone_id
                                )
                              : [...prev, Number(zone.zone_id)];
                          });
                        }}
                      >
                        {zone.name}
                      </option>
                    ))}
                </select>
              </div>
            )}
          </div>

          {/* Phone Number */}
          {(role === 'Super Admin' || fieldNames.includes('Phone Number')) && (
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
                excludeCountries={['il']}
                value={formData.phoneNumber || ''}
                placeholder="Phone Number *"
                onChange={(value: string) =>
                  handleInputChange('phoneNumber', value)
                }
                inputClass="!h-12 !w-full !rounded-md !border !border-gray-300 !bg-white !text-gray-800"
                buttonClass="!bg-white !border !border-gray-300 !h-12"
              />
            </div>
          )}

          {/* Sub role category dropdown*/}
          {(role === 'Super Admin' || fieldNames.includes('Sub Role')) && (
            <div className="mb-2 rounded-lg bg-white px-3 py-2">
              <label className="block text-sm text-gray-500">
                Sub-Role Category
              </label>
              <select
                className="w-full rounded-lg border border-none bg-white text-gray-700"
                onChange={handleSubRoleCategoryChange}
                value={subRoleCategory}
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

          {/* Designation */}
          {(role === 'Super Admin' || fieldNames.includes('Designation')) && (
            <div className="relative">
              <Input
                label="Designation"
                type="text"
                placeholder="Designation"
                value={formData.designation || ''}
                onChange={(e) =>
                  handleInputChange('designation', e.target.value)
                }
                // required
                className="text-gray-800"
              />
            </div>
          )}

          {(role === 'Super Admin' || fieldNames.includes('QID')) && (
            <div className="relative">
              <Input
                label="QID"
                type="text"
                // required
                placeholder="00123456789"
                value={formData.qid || ''} // Ensure `qid` is added to the formData interface
                onChange={(e) => handleInputChange('qid', e.target.value)}
                className="peer mt-2 text-gray-800"
                onInvalid={(e: React.InvalidEvent<HTMLInputElement>) => {
                  e.preventDefault();
                  toast.error('QID is required');
                }}
              />
              <p className="mt-1 text-xs text-gray-500">
                Enter a valid QID (11 digits)
              </p>
            </div>
          )}

          {(role === 'Super Admin' ||
            fieldNames.includes('Passport Number')) && (
            <div className="mb-2">
              <Input
                label="Passport No."
                type="text"
                placeholder="G61E74U52"
                value={formData.passportNumber || ''}
                // required
                className="w-full rounded-lg border border-gray-300 text-gray-700"
                onChange={(e) =>
                  handleInputChange(
                    'passportNumber',
                    e.target.value.toUpperCase()
                  )
                }
              />
            </div>
          )}

          {(role === 'Super Admin' || fieldNames.includes('Affiliation')) && (
            <div className="mb-2">
              <Input
                label="Affiliation"
                type="text"
                placeholder="NovaLabs"
                value={formData.affiliation || ''}
                // required
                className="w-full rounded-lg border border-gray-300 text-gray-700"
                onChange={(e) =>
                  handleInputChange('affiliation', e.target.value)
                }
              />
            </div>
          )}

          {(role === 'Super Admin' || fieldNames.includes('Nationality')) && (
            <div className="mb-2 rounded-lg bg-white px-3 py-2">
              <label className="block text-sm text-gray-500">Nationality</label>
              <select
                title="Nationality"
                // required
                className="w-full rounded-lg border border-none bg-white text-gray-700"
                onChange={(e) =>
                  handleInputChange('nationality', e.target.value)
                }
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

          {(role === 'Super Admin' || fieldNames.includes('Gender')) && (
            <div className="mb-2 rounded-lg bg-white px-3 py-2">
              <label className="block text-sm text-gray-500">Gender</label>
              <select
                title="Gender"
                // required
                className="w-full rounded-lg border border-none bg-white text-gray-700"
                onChange={(e) => handleInputChange('gender', e.target.value)}
                value={formData.gender || ''}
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

          {(role === 'Super Admin' || fieldNames.includes('FEI Number')) && (
            <div className="mb-2">
              <Input
                label="FEI Number"
                type="text"
                placeholder="ABCD12345"
                value={formData.feiNumber || ''}
                className="w-full rounded-lg border border-gray-300 text-gray-700"
                onChange={(e) =>
                  handleInputChange('feiNumber', e.target.value.toUpperCase())
                }
              />
            </div>
          )}

          {(role === 'Super Admin' || fieldNames.includes('Profile Image')) && (
            <div className="mt-4">
              <label className="block text-sm font-semibold text-gray-700">
                Upload Photo
              </label>
              {user?.profileImage && !profileImage && !removeImage && (
                <div className="mb-4 flex items-center gap-4">
                  <Image
                    src={user.profileImage}
                    alt="Current profile"
                    width={100}
                    height={100}
                    className="rounded-lg object-cover"
                  />
                  <p className="text-sm text-gray-600">Current profile image</p>

                  {/* Remove Image Button */}
                  <button
                    type="button"
                    onClick={() => setRemoveImage(true)}
                    className="text-sm text-red-500 hover:text-red-700"
                  >
                    Remove Image
                  </button>
                </div>
              )}
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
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
                <label className="flex flex-col  text-sm text-gray-200 ">
                  <span>
                    Please upload a clear portrait photo that focuses on your
                    face only.
                  </span>
                </label>
              )}
            </div>
          )}
        </form>
      </div>

      {/* Footer buttons: Save and Discard */}
      <div className="mt-6 flex items-center justify-end space-x-2 pt-4">
        <Button
          onClick={handleDiscardClick}
          disabled={isFormEmpty()}
          className="bg-slate-300 font-medium text-gray-600 hover:bg-slate-400 hover:text-gray-800"
        >
          Discard
        </Button>
        <Button
          onClick={handleSaveClick}
          className="rounded-md bg-maroon px-6 py-2 text-white hover:bg-darkmaroon"
          disabled={isSubmitting || isUpdating}
        >
          {isSubmitting || isUpdating ? <ButtonLoader /> : 'Save'}
        </Button>
      </div>

      {/* Modals */}
      <SaveChangesModal
        isModalOpen={isSaveModalOpen}
        closeModal={() => setIsSaveModalOpen(false)}
        handleSave={handleSave}
        entityName="Individual"
      />
      <DiscardChangesModal
        handleDiscard={handleDiscard}
        isModalOpen={isDiscardModalOpen}
        closeModal={() => setIsDiscardModalOpen(false)}
        entityName="Individual"
      />
    </div>
  );
};

export default EditUserForm;
