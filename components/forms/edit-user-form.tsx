'use client';
import DiscardChangesModal from '@/components/modal/discard-changes-modal';
import SaveChangesModal from '@/components/modal/save-changes-modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import { X } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import ButtonLoader from '../loaders/ButtonLoader';
import { useUpdateUserProfile } from '@/react-query/hooks/users/useUpdateUserProfile';
import { useGetSubrolesByRole } from '@/react-query/hooks/roleCategories/useGetSubRoleCategoriesByRoleCategory';
import { useGetRoleCategories } from '@/react-query/hooks/roleCategories/useAllRoleCategories';
import { useTournament } from '@/context/TournamentContext';
import { useSession } from 'next-auth/react';
import { CustomUser } from '@/auth.config';

interface EditUserFormProps {
  user: IUser;
  onClose: () => void;
  onUpdate: (updatedUser: IUser) => void;
}

const EditUserForm: React.FC<EditUserFormProps> = ({
  user,
  onClose,
  onUpdate
}) => {
  const [formData, setFormData] = useState<IUser>(user);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [isDiscardModalOpen, setIsDiscardModalOpen] = useState(false);
  const [selectedRoleCategory, setSelectedRoleCategory] = useState<string>('');
  const [subRoleCategory, setSubRoleCategory] = useState<string>('');

  const { data: session } = useSession();
  const person = session?.user as CustomUser;
  const token = person?.token;

  const { tournamentId } = useTournament();

  console.log('user>>>', user);

  const {
    mutateAsync: updateUserProfile,
    isPending: isUpdating,
    isError
  } = useUpdateUserProfile({
    token: 'token'
  });

  const { data: roleCategories } = useGetRoleCategories({
    token,
    tournamentId: String(tournamentId)
  });

  const { data: subroleCategories } = useGetSubrolesByRole({
    token,
    roleId: selectedRoleCategory
  });

  const handleInputChange = (field: keyof IUser, value: any) => {
    setFormData((prevData) => ({ ...prevData, [field]: value }));
  };

  const handleSaveClick = () => {
    setIsSaveModalOpen(true);
  };

  const handleDiscardClick = () => {
    setIsDiscardModalOpen(true);
  };

  const handleSave = async () => {
    setIsSubmitting(true);
    setIsSaveModalOpen(false);

    try {
      await updateUserProfile({
        userId: Number(user.userId),
        userData: formData
      });
      toast.success('User updated successfully.');
      onUpdate(formData);
      setIsSubmitting(false);
      onClose();
    } catch (error) {
      toast.error('Error updating user. Please try again.');
      setIsSubmitting(false);
    }
  };

  const handleDiscard = () => {
    setIsDiscardModalOpen(false);
    onClose();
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

  return (
    <div className="mx-auto w-full max-w-md">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between pb-3">
        <h2 className="text-xl font-semibold text-gray-800">
          Edit User Details
        </h2>
        <button className="focus:outline-none" onClick={onClose}>
          <X className="text-gray-600" />
        </button>
      </div>

      {/* Form Section in bg-charcoal */}
      <div className="rounded-lg bg-charcoal px-4 pb-6 pt-3 shadow-lg">
        <form className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* First Name */}
            <div className="relative">
              <Input
                label="First Name"
                type="text"
                placeholder="First Name"
                value={formData.firstName || ''}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                className="text-gray-800"
              />
              <p className="mt-1 text-xs text-gray-500">As per QID/Passport</p>
            </div>

            {/* Last Name */}
            <div className="relative">
              <Input
                label="Last Name"
                type="text"
                placeholder="Last Name"
                value={formData.lastName || ''}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                className="text-gray-800"
              />
              <p className="mt-1 text-xs text-gray-500">As per QID/Passport</p>
            </div>
          </div>

          {/* Phone Number */}
          <div className="relative">
            <PhoneInput
              country={'qa'}
              value={formData.phoneNumber || ''}
              placeholder="Phone Number"
              onChange={(value: string) =>
                handleInputChange('phoneNumber', value)
              }
              inputClass="!h-12 !w-full !rounded-md !border !border-gray-300 !bg-white !text-gray-800"
              buttonClass="!bg-white !border !border-gray-300 !h-12"
            />
          </div>

          {/* Email Address */}
          <div className="relative">
            <Input
              label="Email Address"
              type="email"
              placeholder="Email Address"
              value={formData.email || ''}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="text-gray-800"
            />
          </div>

          {/* Role categories */}
          <div className="mb-4 rounded-lg bg-white px-4 py-2">
            <label className="block text-sm text-gray-500">Role Category</label>
            <select
              className="w-full rounded-lg border border-none bg-white text-gray-700"
              onChange={handleRoleCategoryChange}
              value={formData.roleCategoryName}
            >
              {/* <option value="">Select a role category</option> */}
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

          {/* Sub role categories */}
          <div className="mb-2 rounded-lg bg-white px-3 py-2">
            <label className="block text-sm text-gray-500">
              Sub-Role Category
            </label>
            <select
              className="w-full rounded-lg border border-none bg-white text-gray-700"
              value={formData.subRoleCategory}
              onChange={handleSubRoleCategoryChange}
            >
              {/* <option value="">Select a sub-role category</option> */}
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

          {/* Designation */}
          <div className="relative">
            <Input
              type="text"
              placeholder="Designation"
              value={formData.designation || ''}
              onChange={(e) => handleInputChange('designation', e.target.value)}
              className="text-gray-800"
            />
          </div>
        </form>
      </div>

      {/* Footer buttons: Save and Discard */}
      <div className="mt-6 flex items-center justify-end space-x-2 pt-4">
        <Button
          onClick={handleDiscardClick}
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
        isModalOpen={isDiscardModalOpen}
        closeModal={() => setIsDiscardModalOpen(false)}
        entityName="User"
      />
    </div>
  );
};

export default EditUserForm;
