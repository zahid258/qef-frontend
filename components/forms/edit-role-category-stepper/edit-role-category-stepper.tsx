/* eslint-disable max-lines */
'use client';
import { CustomUser } from '@/auth.config';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { useTournament } from '@/context/TournamentContext';
import { cn } from '@/lib/utils';
import SlashIcon from '@/public/slash.svg';
import { useGetAccessZones } from '@/react-query/hooks/accessZone/useGetAccessZonesForTournament';
import { useGetAdminUsers } from '@/react-query/hooks/adminUser/useGetAllAdminUsers';
import { useUpdateForm } from '@/react-query/hooks/form/useUpdateForm';
import { useGetFormFields } from '@/react-query/hooks/formFields/useGetFormFields';
import { useEditRoleCategory } from '@/react-query/hooks/roleCategories/useEditRoleCategory';
import { useEditSubRoleCategory } from '@/react-query/hooks/roleCategories/useEditSubRoleCategories';
import { useGetRoleCategoryDetails } from '@/react-query/hooks/roleCategories/useGetRoleCategoryDetails';
import { useSearchParams } from 'next/navigation';
import {
  closestCenter,
  DndContext,
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { MinusIcon, PlusIcon } from 'lucide-react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import Cropper from 'react-easy-crop';
import { useFieldArray, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import 'react-phone-input-2/lib/style.css';

interface SubRoleCategory {
  subRoleCategoryId: string;
  subRoleCategoryName: string;
  arabicSubRoleCategoryName: string;
  maxIndividuals: number;
  supervisorName: string;
  supervisorEmail: string;
  assignedZones: string[];
}

interface RoleCategoryFormValues {
  englishRoleName: string;
  arabicRoleName: string;
  assignedAdmins: string[];
  subRoleCategories: SubRoleCategory[];
}

interface SortableRowProps {
  id: number;
  field: {
    field_id: number;
    field_name: string;
    input_type: string;
    font_weight: string;
    is_required: boolean;
  };
  handleToggleField: (fieldId: number) => void;
  selectedFields: number[];
}

export const EditRoleCategory: React.FC = () => {
  const form = useForm<RoleCategoryFormValues>({
    defaultValues: {
      englishRoleName: '',
      arabicRoleName: '',
      assignedAdmins: [],
      subRoleCategories: []
    },
    mode: 'onChange'
  });

  const { reset } = form;

  const {
    control,
    formState: { errors }
  } = form;

  const { fields, append } = useFieldArray({
    control,
    name: 'subRoleCategories'
  });

  const router = useRouter();
  const { tournamentId } = useTournament();

  const searchParams = useSearchParams();
  const categoryId = searchParams.get('id') || '';

  const [currentStep, setCurrentStep] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [, setCroppedImage] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [selectedFields, setSelectedFields] = useState<number[]>([]);
  const [sortedFields, setSortedFields] = useState<
    Array<{
      field_id: number;
      field_name: string;
      input_type: string;
      font_weight: string;
      is_required: boolean;
    }>
  >([]);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const loggedInUserEmail = user?.email;

  const { data: roleCategoryDetails } = useGetRoleCategoryDetails({
    token,
    roleCategoryId: categoryId
  });

  const { data: adminsData } = useGetAdminUsers({ token });
  const admins = adminsData?.adminUsers;

  const filteredAdmins = admins?.filter(
    (admin) => admin.email !== loggedInUserEmail
  );

  useEffect(() => {
    if (roleCategoryDetails?.data) {
      const { roleCategory } = roleCategoryDetails.data;

      const assignedAdminIds = roleCategory.Admins.map((admin) =>
        String(admin.user_id)
      );

      const assignedAccessZoneIds = roleCategory.SubRoleCategories.flatMap(
        (subRole) => subRole.AccessZones.map((zone) => String(zone.zone_id))
      );

      reset({
        englishRoleName: roleCategory.eng_name,
        arabicRoleName: roleCategory.arb_name,
        assignedAdmins: assignedAdminIds,
        subRoleCategories: roleCategory.SubRoleCategories.map((subRole) => ({
          subRoleCategoryId: String(subRole.sub_role_category_id),
          subRoleCategoryName: subRole.eng_name,
          arabicSubRoleCategoryName: subRole.arb_name,
          maxIndividuals: subRole.max_users,
          supervisorName: `${subRole.supervisor.first_name} ${subRole.supervisor.last_name}`,
          supervisorEmail: subRole.supervisor.email,
          assignedZones: assignedAccessZoneIds.filter((zoneId) =>
            subRole.AccessZones.map((zone) => String(zone.zone_id)).includes(
              zoneId
            )
          )
        }))
      });
    }
  }, [roleCategoryDetails, reset]);

  const { data: accessZones } = useGetAccessZones({
    tournamentId: String(tournamentId),
    token
  });

  const {
    mutateAsync: editSubRoleCategory,
    isSuccess: subRoleEditSuccess,
    isError: subRoleEditError
  } = useEditSubRoleCategory();

  const { data: FormFields } = useGetFormFields();

  const {
    mutateAsync: editRoleCategory,
    isPending: isEditingRole,
    isSuccess: roleEditSuccess,
    isError: roleEditError
  } = useEditRoleCategory();

  const {
    mutateAsync: updateForm,
    isSuccess: formSuccess,
    isError: formError
  } = useUpdateForm();

  const steps = [
    'General Information',
    'Sub-Role Categories',
    'Generated Form Structure'
  ];

  const handleCreate = () => {
    handleUpdateForm();
  };

  useEffect(() => {
    if (formSuccess) {
      router.push('/dashboard/role-categories');
      toast.success(
        'The role category and sub-role category was successfully updated with updated form.'
      );
    }

    if (formError) {
      toast.error('Failed to update registration form.');
    }
  }, [formSuccess, formError]);

  const handleUpdateForm = async () => {
    await updateForm({
      roleCategoryId: String(categoryId),
      formFields: selectedFields,
      token
    });
  };

  const nextStep = async () => {
    if (currentStep === 0) {
      const { englishRoleName, arabicRoleName, assignedAdmins } =
        form.getValues();

      try {
        await editRoleCategory({
          token,
          roleCategoryId: categoryId,
          engName: englishRoleName,
          arbName: arabicRoleName,
          adminIds: assignedAdmins
        });

        setCurrentStep(currentStep + 1);
      } catch (err) {
        console.error('Error editing role category:', err);
        toast.error('Error editing role category');
      }
    } else if (currentStep === 1) {
      const { subRoleCategories } = form.getValues();

      const subRoleData = subRoleCategories.map((subRole) => {
        const [firstName, lastName = ''] = subRole.supervisorName.split(' ');

        return {
          subRoleCategoryId: subRole.subRoleCategoryId,
          engName: subRole.subRoleCategoryName,
          arbName: subRole.arabicSubRoleCategoryName,
          maxUsers: Number(subRole.maxIndividuals),
          supervisor: {
            firstName,
            lastName,
            email: subRole.supervisorEmail
          },
          accessZones: subRole.assignedZones
        };
      });

      try {
        for (const subRole of subRoleData) {
          await editSubRoleCategory({
            token,
            subRoleCategoryId: String(subRole.subRoleCategoryId),
            engName: subRole.engName,
            arbName: subRole.arbName,
            maxUsers: subRole.maxUsers,
            supervisor: subRole.supervisor,
            accessZones: subRole.accessZones
          });
        }

        setCurrentStep(currentStep + 1);
      } catch (err) {
        console.error('Error editing sub-role category:', err);
        toast.error('Error editing sub-role category');
      }
    } else if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  useEffect(() => {
    if (roleEditSuccess) {
      toast.success('Role category updated successfully.');
    }

    if (roleEditError) {
      toast.error('Failed to update role category.');
    }
  }, [roleEditSuccess, roleEditError]);

  useEffect(() => {
    if (subRoleEditSuccess) {
      toast.success('Sub role category updated successfully.');
    }

    if (subRoleEditError) {
      toast.error('Failed to update sub role category.');
    }
  }, [subRoleEditError, subRoleEditSuccess]);

  // Simulating crop confirmation (for now, just using the original image URL)
  const createCroppedImage = async () => {
    if (file) {
      const croppedUrl = URL.createObjectURL(file);
      setCroppedImage(croppedUrl);
      setIsModalOpen(false);
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setFile(null); // Clear file when modal is closed
    setCrop({ x: 0, y: 0 }); // Reset crop state
    setZoom(1); // Reset zoom
    setRotation(0); // Reset rotation
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prevData) => ({ ...prevData, [field]: value }));
  };

  useEffect(() => {
    if (FormFields?.data) {
      const requiredFieldIds = FormFields.data
        .filter((field) => field.is_required)
        .map((field) => field.field_id);

      setSelectedFields(requiredFieldIds);

      const formattedFields = FormFields.data.map((field) => ({
        ...field,
        font_weight: String(field.font_weight)
      }));
      setSortedFields(formattedFields);
    }
  }, [FormFields]);

  const handleToggleField = (fieldId: number) => {
    setSelectedFields((prev) =>
      prev.includes(fieldId)
        ? prev.filter((id) => id !== fieldId)
        : [...prev, fieldId]
    );
  };

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5
      }
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = sortedFields.findIndex(
        (field) => field.field_id === active.id
      );
      const newIndex = sortedFields.findIndex(
        (field) => field.field_id === over?.id
      );

      if (oldIndex !== -1 && newIndex !== -1) {
        const newSortedFields = arrayMove(sortedFields, oldIndex, newIndex);
        setSortedFields(newSortedFields);
      }
    }
  };

  return (
    <div className="mx-auto">
      {/* Stepper */}
      <div className="mb-8 flex items-center justify-between">
        <p className="mr-3 text-sm text-black">Edit Role Category</p>
        {steps.map((step, index) => (
          <div key={index} className="flex items-center">
            <div
              className={cn(
                'flex size-8 min-w-8 items-center justify-center rounded-full',
                currentStep === index
                  ? 'bg-red-600 text-white'
                  : 'bg-white text-black'
              )}
            >
              {index + 1}
            </div>
            <span className="ml-2 text-xs text-black">{step}</span>
            {index < steps.length - 1 && (
              <div className="mx-4 w-16 border-t-4 border-white" />
            )}
          </div>
        ))}
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(() => {})} className="space-y-8">
          {/* General Information Step */}
          {currentStep === 0 && (
            <>
              {/* English Role Category Name */}
              <FormField
                control={control}
                name="englishRoleName"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        required
                        className="mt-1"
                        label="English Role Category Name"
                        placeholder="IT Support"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage>{errors.englishRoleName?.message}</FormMessage>
                  </FormItem>
                )}
              />

              {/* Arabic Role Category Name */}
              <FormField
                control={control}
                name="arabicRoleName"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        arabic
                        className="mt-1"
                        label="Arabic Role Category Name"
                        placeholder="دعم تكنولوجيا المعلومات"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage>{errors.arabicRoleName?.message}</FormMessage>
                  </FormItem>
                )}
              />

              {/* Assigned Admins */}
              <FormField
                control={control}
                name="assignedAdmins"
                render={({ field }) => (
                  <FormItem className="rounded-lg bg-white p-3">
                    <FormLabel className="font-normal text-gray-500">
                      Assigned Admins
                    </FormLabel>
                    <FormControl>
                      <div className="flex flex-wrap gap-2">
                        {filteredAdmins?.map((admin) => {
                          const fullName = `${admin.first_name} ${admin.last_name}`; // Combine first and last name

                          return (
                            <button
                              key={admin.user_id} // Use admin's unique identifier
                              className={cn(
                                'rounded border px-3 py-1 text-xs text-black',
                                field.value.includes(String(admin.user_id)) // Check if admin is selected
                                  ? 'bg-gray-300' // Highlight selected admin
                                  : 'bg-white'
                              )}
                              onClick={() => {
                                const adminId = String(admin.user_id); // Ensure ID is a string

                                if (field.value.includes(adminId)) {
                                  // If yes, remove it from the selection
                                  field.onChange(
                                    field.value.filter((id) => id !== adminId)
                                  );
                                } else {
                                  // If no, add it to the selection
                                  field.onChange([...field.value, adminId]);
                                }
                              }}
                              type="button"
                            >
                              {fullName} {/* Display the full name */}
                            </button>
                          );
                        })}
                      </div>
                    </FormControl>
                    <FormMessage>{errors.assignedAdmins?.message}</FormMessage>
                  </FormItem>
                )}
              />
            </>
          )}
          {/* Sub-Role Categories Step */}
          {currentStep === 1 && (
            <div className="text-center">
              {fields.length === 0 ? (
                <div className="flex flex-col items-center space-y-6 p-10 text-center">
                  <div className="flex items-center justify-center rounded-full bg-gray-200 p-10">
                    <Image
                      src={SlashIcon}
                      alt="No sub-role categories"
                      className="h-16 w-16 text-gray-400"
                    />
                  </div>
                  <p className="text-lg font-semibold text-gray-700">
                    There are no Sub-Role Categories
                  </p>
                  <Button
                    className="bg-maroon text-white hover:bg-darkmaroon"
                    onClick={() =>
                      append({
                        subRoleCategoryId: '',
                        subRoleCategoryName: '',
                        arabicSubRoleCategoryName: '',
                        maxIndividuals: 0,
                        supervisorName: '',
                        supervisorEmail: '',
                        assignedZones: []
                      })
                    }
                  >
                    Add Sub-Role Category
                  </Button>
                </div>
              ) : (
                <div>
                  {fields.map((field, index) => (
                    <div
                      key={field.id}
                      className="grid grid-cols-1 gap-4 md:grid-cols-2"
                    >
                      {/* English Sub-Role Category Name */}
                      <FormField
                        control={control}
                        name={`subRoleCategories.${index}.subRoleCategoryName`}
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                required
                                className="mt-1"
                                label="English Sub-Role Category Name"
                                placeholder="Novalabs"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage>
                              {
                                errors.subRoleCategories?.[index]
                                  ?.subRoleCategoryName?.message
                              }
                            </FormMessage>
                          </FormItem>
                        )}
                      />
                      {/* Arabic Sub-Role Category Name */}
                      <FormField
                        control={control}
                        name={`subRoleCategories.${index}.arabicSubRoleCategoryName`}
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                arabic
                                className="mt-1"
                                label="Arabic Sub-Role Category Name"
                                placeholder="دعم تكنولوجيا المعلومات"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage>
                              {
                                errors.subRoleCategories?.[index]
                                  ?.arabicSubRoleCategoryName?.message
                              }
                            </FormMessage>
                          </FormItem>
                        )}
                      />
                      {/* Maximum Number of Individuals */}
                      <FormField
                        control={control}
                        name={`subRoleCategories.${index}.maxIndividuals`}
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                required
                                type="number"
                                className="mt-1"
                                label="Maximum Number of Individuals with this Sub-Role"
                                placeholder="10"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage>
                              {
                                errors.subRoleCategories?.[index]
                                  ?.maxIndividuals?.message
                              }
                            </FormMessage>
                          </FormItem>
                        )}
                      />

                      {/* Assigned Zones */}
                      <FormField
                        control={control}
                        name={`subRoleCategories.${index}.assignedZones`}
                        render={({ field }) => (
                          <FormItem className="flex flex-col items-start rounded-lg bg-white px-3 pb-3 pt-1">
                            <FormLabel className="text-left font-normal text-gray-500">
                              Assigned Access Zones
                            </FormLabel>
                            <FormControl>
                              <div className="flex flex-wrap gap-2">
                                {accessZones?.accessZones?.map((zone) => {
                                  const isSelected = field.value?.includes(
                                    String(zone.zone_id)
                                  );
                                  return (
                                    <button
                                      key={zone.zone_id}
                                      className={cn(
                                        'rounded border px-3 py-1 text-xs font-medium',
                                        isSelected
                                          ? 'border-black'
                                          : 'border-transparent'
                                      )}
                                      style={{
                                        backgroundColor:
                                          zone.access_zone_color || '#FFFFFF',
                                        color: zone.access_zone_color
                                          ? '#FFFFFF'
                                          : '#000000'
                                      }}
                                      onClick={() => {
                                        const zoneId = String(zone.zone_id);

                                        if (isSelected) {
                                          field.onChange(
                                            field.value.filter(
                                              (id) => id !== zoneId
                                            )
                                          );
                                        } else {
                                          // If zone_id is not selected, add it to the selection
                                          field.onChange([
                                            ...(field.value || []),
                                            zoneId
                                          ]);
                                        }
                                      }}
                                      type="button"
                                    >
                                      {zone.name} {/* Display the zone name */}
                                    </button>
                                  );
                                })}
                              </div>
                            </FormControl>
                            <FormMessage>
                              {
                                errors.subRoleCategories?.[index]?.assignedZones
                                  ?.message
                              }
                            </FormMessage>
                          </FormItem>
                        )}
                      />

                      {/* Supervisor Name */}
                      <FormField
                        control={control}
                        name={`subRoleCategories.${index}.supervisorName`}
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                required
                                className="mt-1"
                                label="Name of Supervisor"
                                placeholder="Jason Stephen"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage>
                              {
                                errors.subRoleCategories?.[index]
                                  ?.supervisorName?.message
                              }
                            </FormMessage>
                          </FormItem>
                        )}
                      />
                      {/* Supervisor Email */}
                      <FormField
                        control={control}
                        name={`subRoleCategories.${index}.supervisorEmail`}
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                required
                                type="email"
                                className="mt-1"
                                label="Email Address of Supervisor"
                                placeholder="jstephen@novalabs-qa.com"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage>
                              {
                                errors.subRoleCategories?.[index]
                                  ?.supervisorEmail?.message
                              }
                            </FormMessage>
                          </FormItem>
                        )}
                      />
                    </div>
                  ))}
                  {/* Add and Remove Buttons */}
                  {/* <div className="mt-4 flex justify-center space-x-3">
                    <Button
                      className="bg-maroon text-white"
                      onClick={() =>
                        append({
                          subRoleCategoryId: '',
                          subRoleCategoryName: '',
                          arabicSubRoleCategoryName: '',
                          maxIndividuals: 0,
                          supervisorName: `${
                            roleCategoryDetails?.data?.roleCategory
                              ?.SubRoleCategories[0]?.supervisor?.first_name ||
                            ''
                          } ${
                            roleCategoryDetails?.data?.roleCategory
                              ?.SubRoleCategories[0]?.supervisor?.last_name ||
                            ''
                          }`,
                          supervisorEmail:
                            roleCategoryDetails?.data?.roleCategory
                              ?.SubRoleCategories[0]?.supervisor?.email || '',
                          assignedZones: []
                        })
                      }
                    >
                      Add
                    </Button>
                    <Button
                      className="bg-maroon text-white"
                      onClick={() => remove(fields.length - 1)}
                      disabled={fields.length === 0}
                    >
                      Remove
                    </Button>
                  </div> */}
                </div>
              )}
            </div>
          )}
          {/* Generated Form Structure Step */}
          {currentStep === 2 && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* Left side: Input fields using table */}
              <div className="rounded-lg border bg-white p-4 text-xs text-black">
                <DndContext
                  sensors={sensors}
                  collisionDetection={closestCenter}
                  onDragEnd={handleDragEnd}
                >
                  <SortableContext
                    items={sortedFields.map((field) => field.field_id)}
                    strategy={verticalListSortingStrategy}
                  >
                    <table className="min-w-full table-auto border-collapse text-left">
                      <thead>
                        <tr>
                          <th className="px-2 py-2 text-sm text-gray-600">
                            INPUT FIELD
                          </th>
                          <th className="px-2 py-2 text-sm text-gray-600">
                            INPUT TYPE
                          </th>
                          <th className="px-2 py-2 text-sm text-gray-600">
                            WEIGHT
                          </th>
                          <th className="px-2 py-2 text-sm text-gray-600" />
                        </tr>
                      </thead>
                      <tbody>
                        {sortedFields.map((field) => (
                          <SortableRow
                            key={field.field_id}
                            id={field.field_id}
                            field={field}
                            handleToggleField={handleToggleField}
                            selectedFields={selectedFields}
                          />
                        ))}
                      </tbody>
                    </table>
                  </SortableContext>
                </DndContext>
              </div>

              {/* Right side: Form Preview */}
              <div className="rounded-lg border bg-white p-6 shadow-sm">
                <h3 className="mb-4 text-center font-semibold text-gray-600">
                  FORM PREVIEW
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {sortedFields.map((field) =>
                    selectedFields.includes(field.field_id) &&
                    field.field_id !== 9 ? (
                      <div key={field.field_id}>
                        <Input
                          label={field.field_name}
                          value={formData[field.field_name] || ''}
                          onChange={(e) =>
                            handleInputChange(field.field_name, e.target.value)
                          }
                          onBlur={(e) => {
                            const value = e.target.value;

                            if (
                              field.field_name.toLowerCase().includes('email')
                            ) {
                              const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                              if (!emailPattern.test(value)) {
                                toast.error('Invalid email format');
                              }
                            }
                          }}
                          className="!h-14 !w-full !rounded-lg !border !border-gray-300 !bg-white"
                        />
                        {field.field_id < 3 && (
                          <p className="text-xs text-gray-400">
                            As per Passport/ID
                          </p>
                        )}
                      </div>
                    ) : null
                  )}
                </div>

                {selectedFields?.includes(9) && (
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
                          or <a className="underline">click to upload</a>
                          <input
                            type="file"
                            id="fileInput"
                            accept="image/*"
                            className="sr-only"
                            readOnly
                          />
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Other static form fields */}
                {/* <div className="mt-4">
                  <Input
                    label="Email Address"
                    value={formData.email || ''}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                  />
                </div> */}
                {/* <div className="mt-4">
                  <div>
                    <PhoneInput
                      country={'qa'}
                      value={formData.phoneNumber || ''}
                      placeholder="Phone Number"
                      onChange={(value: string) =>
                        handleInputChange('phoneNumber', value)
                      }
                      inputClass="!h-14 !w-full !rounded-lg !border !border-gray-300 !bg-white !pr-4 !pb-0 !pt-3 !text-base !text-gray-800 !shadow-sm !transition-colors !focus:border-indigo-500 !focus:ring-1 !focus:ring-indigo-500 !focus-visible:outline-none !placeholder-gray-400"
                      buttonClass="!bg-white !border !border-gray-300 !h-14 !pt-3"
                      containerClass="phone-input-container"
                      dropdownStyle={{
                        backgroundColor: 'white',
                        color: 'black'
                      }}
                    />
                  </div>
                </div> */}

                {/* <div className="mt-4">
                  <Input
                    label="Sub-Role Category"
                    value={formData.subRole || ''}
                    onChange={(e) =>
                      handleInputChange('subRole', e.target.value)
                    }
                  />
                </div> */}

                {/* <div className="mt-4">
                  <label className="block text-sm font-semibold text-gray-700">
                    Upload Photo
                  </label>
                  <div className="flex items-center justify-center rounded-lg border-2 border-dashed p-4">
                    <div className="text-center">
                      {!croppedImage ? (
                        <>
                          <p className="text-gray-400">
                            Drag your .jpg or .png file here
                          </p>
                          <p className="text-red-500">
                            or{' '}
                            <a
                              className="underline hover:cursor-pointer"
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
                              onChange={handleFileChange}
                              className="sr-only"
                            />
                          </p>
                        </>
                      ) : (
                        <Image
                          src={croppedImage}
                          alt="Cropped"
                          width={160}
                          height={160}
                          className="h-40 w-40 rounded-lg object-cover"
                        />
                      )}
                    </div>
                  </div>
                  {!croppedImage && (
                    <p className="mt-2 text-gray-500">No file added</p>
                  )}
                </div> */}
              </div>
            </div>
          )}
          {/* Action Buttons */}
          <div className="mt-8 flex justify-between">
            <Button
              className="bg-gray-300 text-black"
              onClick={prevStep}
              disabled={currentStep === 0}
            >
              {currentStep === 0 ? 'Discard' : 'Back'}
            </Button>
            {currentStep < steps.length - 1 && (
              <Button
                className="bg-maroon text-white hover:bg-darkmaroon"
                onClick={nextStep}
                disabled={isEditingRole}
              >
                Next
                {/* {currentStep === 1 ? 'Skip' : 'Next'} */}
              </Button>
            )}
            {currentStep === steps.length - 1 && (
              <Button
                className="bg-maroon text-white hover:bg-darkmaroon"
                onClick={handleCreate}
              >
                Save Changes
              </Button>
            )}
          </div>
        </form>
      </Form>
      {/* Cropper Dialog */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="bg-white text-black">
          <DialogHeader>
            <DialogTitle>Crop Photo</DialogTitle>
          </DialogHeader>

          <div className="relative h-72 w-full">
            {file && (
              <Cropper
                image={URL.createObjectURL(file)}
                crop={crop}
                zoom={zoom}
                rotation={rotation}
                aspect={1}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onRotationChange={setRotation}
              />
            )}
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div className="w-full">
              <label className="block text-sm font-semibold">Zoom</label>
              <Slider
                value={[zoom]}
                min={1}
                max={3}
                step={0.1}
                onValueChange={(value) => setZoom(value[0])}
                className="mt-2 bg-maroon hover:bg-darkmaroon"
              />
            </div>
            <div className="ml-4 w-full">
              <label className="block text-sm font-semibold">Rotation</label>
              <Slider
                value={[rotation]}
                min={0}
                max={360}
                step={1}
                onValueChange={(value) => setRotation(value[0])}
                className="mt-2"
              />
            </div>
          </div>

          <DialogFooter>
            <Button onClick={handleModalClose} variant="ghost">
              Cancel
            </Button>
            <Button
              onClick={createCroppedImage}
              className="bg-maroon text-white hover:bg-darkmaroon"
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

const SortableRow: React.FC<SortableRowProps> = ({
  id,
  field,
  handleToggleField,
  selectedFields
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    cursor: 'grab'
  };

  return (
    <tr
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="border-t"
    >
      <td className="flex items-center px-2 py-2">
        {/* Drag handle */}
        <span className="mr-2 cursor-move">&#x2630;</span>
        <div>
          <p>{field.field_name}</p>
          {field.field_id < 3 && (
            <span className="text-xs text-gray-400">As per Passport/ID</span>
          )}
        </div>
      </td>
      <td className="px-2 py-2">{field.input_type}</td>
      <td className="px-2 py-2">{field.font_weight}</td>
      <td className="flex items-center px-2 py-2">
        <button
          onClick={() => handleToggleField(field.field_id)}
          disabled={field.is_required}
          className={`mr-2 rounded-full p-1 text-white ${
            selectedFields.includes(field.field_id)
              ? 'bg-red-600'
              : 'bg-green-600'
          } ${field.is_required ? 'cursor-not-allowed opacity-50' : ''}`}
        >
          {selectedFields.includes(field.field_id) ? (
            <MinusIcon className="h-4 w-4" />
          ) : (
            <PlusIcon className="h-4 w-4" />
          )}
        </button>
      </td>
    </tr>
  );
};
