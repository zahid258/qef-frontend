/* eslint-disable max-lines */
'use client';
import { X } from 'lucide-react';
import { useSession } from 'next-auth/react';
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
import { useGetFormFieldsForRoleCategory } from '@/react-query/hooks/form/useGetFormByRoleCategoryId';
import { useGetRoleCategories } from '@/react-query/hooks/roleCategories/useAllRoleCategories';
import { useGetSubrolesByRole } from '@/react-query/hooks/roleCategories/useGetSubRoleCategoriesByRoleCategory';
import { useUpdateUserProfile } from '@/react-query/hooks/users/useUpdateUserProfile';
import { validateEmail } from '@/utils/validateEmail';
import { validatePhoneNumber } from '@/utils/validatePhoneNumber';
import 'react-phone-input-2/lib/style.css';
import { useGetAccessZones } from '@/react-query/hooks/accessZone/useGetAccessZonesForTournament';
import ButtonLoader from '../loaders/ButtonLoader';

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
    roleCategoryId: selectedRoleCategory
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
    status: 'active'
  });

  const handleDiscard = () => {
    setIsDiscardModalOpen(false);
    setFormData(initialUserData);
    onClose();
  };

  const handleSave = async () => {
    setIsSubmitting(true);
    setIsSaveModalOpen(false);

    if (!formData.lastName?.trim()) {
      toast.error('Last Name is required');
      setIsSubmitting(false);
      return;
    }

    if (!validateEmail(formData.email || '')) {
      toast.error('Invalid email address.');
      setIsSubmitting(false);
      return;
    }

    // Validate phone number if it's included in the form
    if (fieldNames.includes('Phone Number')) {
      if (!validatePhoneNumber(formData.phoneNumber)) {
        toast.error('Invalid phone number.');
        setIsSubmitting(false);
        return;
      }
    }

    const formDataPayload: any = {
      email: formData.email || '',
      first_name: formData.firstName || '',
      last_name: formData.lastName || '',
      arb_first_name: formData.arbLastName || '',
      arb_last_name: formData.arbLastName || '',
      phone_number: formData.phoneNumber || '',
      designation: formData.designation || '',
      national_id: formData.passportNumber || '',
      nationality: formData.nationality || '',
      gender: formData.gender || '',
      affiliation: formData.affiliation || '',
      roleCategoryId: selectedRoleCategory || '',
      subRoleCategoryId: subRoleCategory || '',
      perviousSubCategoryId: user.subRoleCategoryId,
      profileImage,
      accessZones: selectedAccessZones,
    };

    try {
      await updateUserProfile({
        userId: user.userId,
        ...formDataPayload
      });
      toast.success('User updated successfully.');
      onClose();
    } catch (error) {
      toast.error('Error updating user. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files ? e.target.files[0] : undefined;
    setProfileImage(file);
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

  const handleRemoveImage = () => {
    setProfileImage(undefined);
    const fileInput = document.getElementById('upload') as HTMLInputElement;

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

  return (
    <>
      {/* Header */}
      <div className="mb-4 flex items-center justify-between pb-3">
        <h2 className="text-xl font-semibold text-gray-800">
          Edit User Details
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
            {/* First Name */}
            {fieldNames.includes('First Name') && (
              <div className="relative">
                <Input
                  label="First Name"
                  type="text"
                  placeholder="First Name"
                  value={formData.firstName || ''}
                  onChange={(e) =>
                    handleInputChange('firstName', e.target.value)
                  }
                  className="text-gray-800"
                />
                <p className="mt-1 text-xs text-gray-500">
                  As per QID/Passport
                </p>
              </div>
            )}

            {/* Last Name */}
            {fieldNames.includes('Last Name') && (
              <div className="relative">
                <Input
                  label="Last Name"
                  type="text"
                  placeholder="Last Name"
                  value={formData.lastName || ''}
                  onChange={(e) =>
                    handleInputChange('lastName', e.target.value)
                  }
                  className="text-gray-800"
                />
                <p className="mt-1 text-xs text-gray-500">
                  As per QID/Passport
                </p>
              </div>
            )}
          </div>
          {fieldNames.includes('Arabic First Name') && (
            <div className="relative">
              <Input
                label="Arabic First Name"
                type="text"
                placeholder="Arabic First Name"
                value={formData.arbFirstName || ''}
                onChange={(e) =>
                  handleInputChange('arbFirstName', e.target.value)
                }
                className="placeholder-left peer mt-2 text-right text-gray-800"
              />
              <p className="mt-1 text-sm text-gray-500">As per QID/Passport</p>
            </div>
          )}
          {fieldNames.includes('Arabic Last Name') && (
            <div className="relative">
              <Input
                label="Arabic Last Name"
                type="text"
                placeholder="Arabic Last Name"
                value={formData.arbLastName || ''}
                onChange={(e) =>
                  handleInputChange('arbLastName', e.target.value)
                }
                className="placeholder-left peer mt-2 text-right text-gray-800"
              />
              <p className="mt-1 text-sm text-gray-500">As per QID/Passport</p>
            </div>
          )}

          {/* Email Address */}
          {fieldNames.includes('Email Address') && (
            <div className="relative">
              <Input
                label="Email Address"
                type="email"
                placeholder="Email Address"
                value={formData.email || ''}
                onChange={(e) =>
                  handleInputChange('email', e.target.value.toLowerCase())
                }
                className="text-gray-800"
              />
            </div>
          )}

          {/* TODO: Design changes as per figma */}
          {/* Assign Access Zone to user */}
          <div className="mb-4 rounded-lg bg-white px-4 py-2">
            <label className="block text-sm text-gray-500">Access Zones</label>
            <select
              className="w-full rounded-lg border bg-white text-gray-700"
              multiple
              onChange={handleAccessZoneChange}
              value={selectedAccessZones.map(String)}
            >
              {accessZones?.accessZones?.map((zone) => (
                <option key={zone.zone_id} value={zone.zone_id}>
                  {zone.name}
                </option>
              ))}
            </select>
          </div>

          {/* Phone Number */}
          {fieldNames.includes('Phone Number') && (
            <div className="relative">
              <PhoneInput
                country="qa"
                excludeCountries={['il']}
                value={formData.phoneNumber || ''}
                placeholder="Phone Number"
                onChange={(value: string) =>
                  handleInputChange('phoneNumber', value)
                }
                inputClass="!h-12 !w-full !rounded-md !border !border-gray-300 !bg-white !text-gray-800"
                buttonClass="!bg-white !border !border-gray-300 !h-12"
              />
            </div>
          )}

          {/* Sub role category dropdown*/}
          {fieldNames.includes('Sub Role') && (
            <div className="mb-2 rounded-lg bg-white px-3 py-2">
              <label className="block text-sm text-gray-500">
                Sub-Role Category
              </label>
              <select
                className="w-full rounded-lg border border-none bg-white text-gray-700"
                onChange={handleSubRoleCategoryChange}
                value={subRoleCategory}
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
          {fieldNames.includes('Designation') && (
            <div className="relative">
              <Input
                label="Designation"
                type="text"
                placeholder="Designation"
                value={formData.designation || ''}
                onChange={(e) =>
                  handleInputChange('designation', e.target.value)
                }
                className="text-gray-800"
              />
            </div>
          )}

          {fieldNames.includes('QID') && (
            <div className="mb-2">
              <Input
                label="QID"
                type="text"
                placeholder="00123456789"
                className="w-full rounded-lg border border-gray-300 text-gray-700"
              />
            </div>
          )}

          {fieldNames.includes('QID/Passport Number') && (
            <div className="mb-2">
              <Input
                label="Passport No."
                type="text"
                placeholder="G61E74U52"
                value={formData.passportNumber || ''}
                className="w-full rounded-lg border border-gray-300 text-gray-700"
                onChange={(e) =>
                  handleInputChange('passportNumber', e.target.value)
                }
              />
            </div>
          )}

          {fieldNames.includes('Affiliation') && (
            <div className="mb-2">
              <Input
                label="Affiliation"
                type="text"
                placeholder="NovaLabs"
                value={formData.affiliation || ''}
                className="w-full rounded-lg border border-gray-300 text-gray-700"
                onChange={(e) =>
                  handleInputChange('affiliation', e.target.value)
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
                      onChange={handleFileChange}
                    />
                  </p>
                </div>
              </div>

              {/* Show file name if a file is selected */}
              {profileImage && (
                <div className="mt-2 flex w-full justify-between text-sm text-gray-600 ">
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
        entityName="User"
      />
      <DiscardChangesModal
        handleDiscard={handleDiscard}
        isModalOpen={isDiscardModalOpen}
        closeModal={() => setIsDiscardModalOpen(false)}
        entityName="User"
      />
    </>
  );
};

export default EditUserForm;
