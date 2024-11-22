/* eslint-disable max-lines */
'use client';
import { MinusIcon, PlusIcon } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import Cropper from 'react-easy-crop';
import { useFieldArray, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { ChevronDown, ChevronUp } from 'lucide-react';
import tick from '../../../public/tick-circle.svg';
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
import { useGetAccessZones } from '@/react-query/hooks/accessZone/useGetAccessZonesForTournament';
import { useGetAdminUsers } from '@/react-query/hooks/adminUser/useGetAllAdminUsers';
import { useGenerateForm } from '@/react-query/hooks/form/useGenerateForm';
import { useGetFormFields } from '@/react-query/hooks/formFields/useGetFormFields';
import { useCreateRoleCategory } from '@/react-query/hooks/roleCategories/useCreateRoleCategory';
import { useCreateSubRoleCategory } from '@/react-query/hooks/roleCategories/useCreateSubRoleCategory';
import 'react-phone-input-2/lib/style.css';
import { RoleSteps } from '@/constants/steps';
import Image from 'next/image';
import Slash from '@/public/slash.svg';
import { Checkbox } from '@/components/ui/checkbox';

interface SubRoleCategory {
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

export const CreateRoleCategory: React.FC = () => {
  const form = useForm<RoleCategoryFormValues>({
    defaultValues: {
      englishRoleName: '',
      arabicRoleName: '',
      assignedAdmins: [],
      subRoleCategories: []
    },
    mode: 'onChange'
  });

  const {
    control,
    formState: { errors }
  } = form;

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'subRoleCategories'
  });

  const router = useRouter();
  const { tournamentId } = useTournament();

  const [currentStep, setCurrentStep] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [, setCroppedImage] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [roleCategoryId, setRoleCategoryId] = useState<number | null>(null);
  const [selectedFields, setSelectedFields] = useState<number[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isRoleOpen, setIsRoleOpen] = useState(false);
  const [selectedSubRole, setSelectedSubRole] = useState<number[]>([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedRoleItems, setSelectedRoleItems] = useState([]);
  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const { data: adminsData } = useGetAdminUsers({ token });
  const admins = adminsData?.adminUsers;

  const { data: accessZones } = useGetAccessZones({
    tournamentId: String(tournamentId),
    token
  });

  const { data: FormFields } = useGetFormFields();

  const {
    mutateAsync: createRoleCategory,
    isPending,
    isSuccess,
    isError
  } = useCreateRoleCategory();

  const {
    mutateAsync: createSubRole,
    isPending: isCreatingSubRole,
    isError: subRoleCategoryFail,
    isSuccess: subRoleCategorySuccess
  } = useCreateSubRoleCategory();

  const {
    mutateAsync: generateForm,
    isSuccess: formSuccess,
    isError: formError
  } = useGenerateForm();

  useEffect(() => {
    if (formSuccess) {
      router.push('/dashboard/role-categories');
      toast.success(
        'The role category and sub-role category was successfully created with a generated form.'
      );
    }

    if (formError) {
      toast.error('Failed to generated registration form.');
    }
  }, [formSuccess, formError]);

  useEffect(() => {
    if (isSuccess) {
      toast.success('Role category created successfully.');
    }

    if (isError) {
      toast.error('Failed to create role category.');
    }
  }, [isError, isSuccess]);

  useEffect(() => {
    if (subRoleCategorySuccess) {
      toast.success('Sub role categories created successfully.');
    }

    if (subRoleCategoryFail) {
      toast.error('Failed to creat sub role categories.');
    }
  }, [subRoleCategoryFail, subRoleCategorySuccess]);

  const steps = RoleSteps;

  const handleCreate = () => {
    handleGenerateForm();
  };

  const nextStep = async () => {
    if (currentStep === 0) {
      // Handle creating role category on the first step
      const { englishRoleName, arabicRoleName, assignedAdmins } =
        form.getValues();

      if (!englishRoleName) {
        toast.error('English Role Category Name is required');
        return;
      }

      // Call createRoleCategory and wait for it to complete
      try {
        // Use await to wait for the promise to resolve
        const response = await createRoleCategory({
          token,
          tournamentId: String(tournamentId),
          engName: englishRoleName,
          arbName: arabicRoleName,
          adminIds: assignedAdmins
        });

        // If the API call is successful, store the roleCategoryId
        setRoleCategoryId(response.data.roleCategoryId); // Store the ID

        // Go to the next step
        setCurrentStep(currentStep + 1);
      } catch (err) {
        console.error('Error creating role category:', err);
        toast.error('Error creating role category');
      }
    } else if (currentStep === 1) {
      const { subRoleCategories } = form.getValues(); // Get all subRoleCategories from form
      // Validate subRoleCategories to ensure required fields are present
      for (const subRole of subRoleCategories) {
        if (subRole.assignedZones.length === 0) {
          toast.error('At least one access zone must be assigned.');
          return;
        }
        if (!subRole.arabicSubRoleCategoryName) {
          toast.error('Arabic sub-role category name is required.');
          return;
        }

        if (!subRole.maxIndividuals) {
          toast.error('Max individuals not set. Please define it.');
          return;
        }

        if (!subRole.subRoleCategoryName) {
          toast.error('English name is required for all sub-role categories');
          return;
        }

        if (!subRole.supervisorName) {
          toast.error(
            'Supervisor name is required for all sub-role categories'
          );
          return;
        }

        if (!subRole.supervisorEmail) {
          toast.error(
            'Supervisor email is required for all sub-role categories'
          );
          return;
        }
        const emailPattern = /^[a-z0-9@.]+$/;
        if (!emailPattern.test(subRole.supervisorEmail)) {
          toast.error(
            'Supervisor email must only contain lowercase letters, numbers, "@" or ".", and must not include spaces or other special characters.'
          );
          return;
        }
      }

      // Map through each subRoleCategory and adjust accordingly
      const subRoleData = subRoleCategories.map((subRole) => {
        const supervisorNameParts = subRole.supervisorName.split(' ');

        return {
          engName: subRole.subRoleCategoryName,
          arbName: subRole.arabicSubRoleCategoryName,
          maxUsers: Number(subRole.maxIndividuals), // Ensure maxUsers is a number
          supervisor: {
            firstName: supervisorNameParts[0], // Get first name
            lastName: supervisorNameParts[1] || '', // Get last name or empty string if not available
            email: subRole.supervisorEmail // Use email from current sub-role
          },
          accessZones: subRole.assignedZones // Access zones remains unchanged
        };
      });

      try {
        const roleCategoryIdToUse =
          roleCategoryId !== null ? roleCategoryId : 0;

        for (const subRole of subRoleData) {
          // Call createSubRole to create the sub-role category for each item

          await createSubRole({
            token,
            roleCategoryId: roleCategoryIdToUse, // Use the roleCategoryId created in step 0
            engName: subRole.engName,
            arbName: subRole.arbName,
            maxUsers: subRole.maxUsers,
            supervisor: subRole.supervisor, // Use specific supervisor details for each sub-role
            accessZones: subRole.accessZones
          });
        }

        // If all API calls are successful, go to the next step
        setCurrentStep(currentStep + 1);
      } catch (err) {
        console.error('Error creating sub-role category:', err);
        // Handle error (you could show a toast or set an error state)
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

  const handleSkip = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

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
    }
  }, [FormFields]);

  const handleToggleField = (fieldId: number) => {
    setSelectedFields((prev) =>
      prev.includes(fieldId)
        ? prev.filter((id) => id !== fieldId)
        : [...prev, fieldId]
    );
  };

  const handleGenerateForm = async () => {
    const roleCategoryIdToUse = roleCategoryId !== null ? roleCategoryId : 0;
    await generateForm({
      roleCategoryId: String(roleCategoryIdToUse),
      formFields: selectedFields,
      token
    });
  };

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };
  const toggleSubRoleDropdown = () => {
    setIsRoleOpen((prev) => !prev);
  };
  const discardField = () => {
    if (currentStep === 0) {
      form.reset();
      setSelectedItems([]);
    } else if (currentStep === 1) {
      fields.forEach((_, index) => remove(index));
    }
  };
  const handleEmailChange = (email: string) => {
    const updatedSubRoles = fields.map((field, index) => ({
      ...field,
      supervisorEmail: email
    }));
    form.setValue('subRoleCategories', updatedSubRoles);
  };
  const toggleSelectSubRole = (index: number) => {
    setSelectedSubRole(
      (prev) =>
        prev.includes(index)
          ? prev.filter((i) => i !== index) // Unselect
          : [...prev, index] // Select
    );
  };
  return (
    <div className="w-full ">
      {/* Stepper */}
      <div className="mb-8 flex w-full items-center  justify-start ">
        <p className="mr-3 text-nowrap text-base text-black">
          Create New Role Category
        </p>

        {steps.map((step, index) => (
          <>
            {step.step === 'General Information' && currentStep === 0 && (
              <div key={index} className="flex w-full  items-center gap-[12px]">
                <div
                  className={cn(
                    'flex size-8 min-w-8 items-center justify-center rounded-full',
                    currentStep === index
                      ? 'bg-[#881439] text-white'
                      : 'bg-white text-black'
                  )}
                >
                  {index + 1}
                </div>
                {(currentStep === index ||
                  (currentStep === 0 && index === 0)) && (
                  <span className="text-nowrap text-[16px] text-black">
                    {step.step}
                  </span>
                )}
                {(currentStep === index ||
                  (currentStep === 0 && index === 0)) && (
                  <div className="flex w-full ">
                    <div className="h-[3px] flex-grow bg-white" />
                  </div>
                )}
                <div
                  className={cn(
                    'flex size-8 min-w-8 items-center justify-center rounded-full',
                    currentStep !== index
                      ? 'bg-[#881439] text-white'
                      : 'bg-white text-black'
                  )}
                >
                  2
                </div>
                {(currentStep === index ||
                  (currentStep === 0 && index === 0)) && (
                  <div className="flex w-full ">
                    <div className="h-[3px] flex-grow bg-white" />
                  </div>
                )}
                <div
                  className={cn(
                    'flex size-8 min-w-8 items-center justify-center rounded-full',
                    currentStep !== index
                      ? 'bg-[#881439] text-white'
                      : 'bg-white text-black'
                  )}
                >
                  3
                </div>
              </div>
            )}
            {step.step === 'Sub-Role Categories' && currentStep === 1 && (
              <div key={index} className="flex w-full  items-center gap-[12px]">
                <div
                  className={cn(
                    'flex size-8 min-w-8 items-center justify-center rounded-full',
                    currentStep === index
                      ? 'bg-[#881439] text-white'
                      : 'bg-white text-black'
                  )}
                >
                  <Image src={tick} alt="" width={20} height={20} />
                </div>
                {(currentStep === index ||
                  (currentStep === 1 && index === 0)) && (
                  <div className="flex w-full items-center  justify-start gap-[12px]">
                    <div className="h-[3px] flex-grow bg-[#881439]" />
                  </div>
                )}
                <div
                  className={cn(
                    'flex size-8 min-w-8 items-center justify-center rounded-full',
                    currentStep === index
                      ? 'bg-[#881439] text-white'
                      : 'bg-white text-black'
                  )}
                >
                  {index + 1}
                </div>
                {(currentStep === index ||
                  (currentStep === 1 && index === 0)) && (
                  <span className=" text-nowrap  text-[16px] font-normal text-black">
                    {step.step}
                  </span>
                )}
                {(currentStep === index ||
                  (currentStep === 1 && index === 0)) && (
                  <div className="h-[3px] w-full   bg-white" />
                )}
                <div
                  className={cn(
                    'flex size-8 min-w-8 items-center justify-center rounded-full',
                    currentStep !== index
                      ? 'bg-[#881439] text-white'
                      : 'bg-white text-black'
                  )}
                >
                  3
                </div>
              </div>
            )}
            {step.step === 'Generated Form Structure' && currentStep === 2 && (
              <div key={index} className="flex w-full  items-center gap-[12px]">
                <div
                  className={cn(
                    'flex size-8 min-w-8  items-center justify-center rounded-full',
                    currentStep === index
                      ? 'bg-[#881439] text-white'
                      : 'bg-white text-black'
                  )}
                >
                  <Image src={tick} alt="" width={20} height={20} />
                </div>
                {(currentStep === index ||
                  (currentStep === 2 && index === 0)) && (
                  <div className="h-[3px] w-full bg-[#881439]" />
                )}
                <div
                  className={cn(
                    'flex size-8 min-w-8 items-center justify-center rounded-full',
                    currentStep === index
                      ? 'bg-[#881439] text-white'
                      : 'bg-white text-black'
                  )}
                >
                  <Image src={tick} alt="" width={25} height={25} />
                </div>
                {(currentStep === index ||
                  (currentStep === 2 && index === 0)) && (
                  <div className="h-[3px] w-full bg-[#881439]" />
                )}
                <div
                  className={cn(
                    'flex size-8 min-w-8 items-center justify-center rounded-full',
                    currentStep === index
                      ? 'bg-[#881439] text-white'
                      : 'bg-white text-black'
                  )}
                >
                  {index + 1}
                </div>
                {(currentStep === index ||
                  (currentStep === 2 && index === 0)) && (
                  <div className="flex w-full items-center  justify-start gap-[12px]">
                    <span className="text-nowrap  text-[16px] font-normal text-black">
                      {step.step}
                    </span>
                  </div>
                )}
              </div>
            )}
          </>
        ))}
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(() => {})}
          className={`"  space-y-8 ${
            currentStep === 0 && 'relative max-w-[50%]'
          }`}
        >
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
                      <div className=" flex  justify-between">
                        <div className="flex flex-wrap gap-2">
                          {selectedItems?.map((item, index) => {
                            return (
                              <button
                                key={index}
                                className={cn(
                                  'rounded border px-3 py-1 text-xs text-black',
                                  field.value.includes(String(item))
                                    ? 'bg-gray-300'
                                    : 'bg-white'
                                )}
                                onClick={() => {
                                  setSelectedItems((prev) =>
                                    prev.filter(
                                      (selectedItem) => selectedItem !== item
                                    )
                                  );
                                  field.onChange(
                                    field.value.filter(
                                      (id) => id !== String(item)
                                    )
                                  );
                                }}
                                type="button"
                              >
                                {item}
                              </button>
                            );
                          })}
                        </div>

                        {isOpen && (
                          <div className="absolute left-0 top-[280px] z-40 flex w-full flex-col justify-start gap-y-4 rounded-xl bg-white p-3 ">
                            {admins?.slice(0).map((admin) => {
                              const fullName = `${admin.first_name} ${admin.last_name}`;
                              return (
                                <button
                                  key={admin.user_id}
                                  className={cn(
                                    ' w-full rounded px-3 py-1 text-start text-xs text-black',
                                    field.value.includes(String(admin.user_id)) // Check if admin is selected
                                      ? 'bg-gray-300' // Highlight selected admin
                                      : 'bg-white'
                                  )}
                                  onClick={() => {
                                    const adminId = String(admin.user_id); // Ensure ID is a string

                                    if (field.value.includes(adminId)) {
                                      // If adminId is in the field.value, remove it
                                      field.onChange(
                                        field.value.filter(
                                          (id) => id !== adminId
                                        )
                                      );

                                      // Remove the fullName from selectedItems
                                      setSelectedItems((prev) =>
                                        prev.filter((item) => item !== fullName)
                                      );
                                    } else {
                                      // If adminId is not in the field.value, add it
                                      field.onChange([...field.value, adminId]);

                                      // Add the fullName to selectedItems
                                      setSelectedItems((prev: any) => {
                                        if (!prev.includes(fullName)) {
                                          return [...prev, fullName];
                                        }
                                        return prev; // No changes if already present
                                      });
                                    }
                                  }}
                                  type="button"
                                >
                                  {fullName} {/* Display the full name */}
                                </button>
                              );
                            })}
                          </div>
                        )}
                        <button
                          className="inline-flex items-center px-4 py-2 text-lg font-medium text-gray-700 "
                          onClick={toggleDropdown}
                        >
                          {isOpen ? (
                            <ChevronUp className="ml-2 h-6 w-6" />
                          ) : (
                            <ChevronDown className="ml-2 h-6 w-6" />
                          )}
                        </button>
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
                <div className="flex min-h-screen flex-col items-center justify-center space-y-6">
                  <Image src={Slash} alt="" width={200} height={200} />
                  <p className="text-[20px] font-normal text-gray-700">
                    There are no Sub-Role Categories
                  </p>
                  <Button
                    className="bg-maroon text-white"
                    onClick={() =>
                      append({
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
                <div
                  className={`${
                    fields.length > 2 ? 'max-h-screen' : 'min-h-screen'
                  } selectscroll overflow-y-auto px-1 py-4`}
                >
                  {fields.map((field, index) => {
                    const selected = selectedSubRole.includes(index);
                    return (
                      <div
                        key={field.id}
                        className="relative mb-4 grid w-full grid-cols-1 gap-3 rounded-2xl border border-dashed border-black60 p-3 md:grid-cols-2"
                      >
                        <div className="absolute -top-3 start-3 flex items-center justify-center gap-x-2 rounded-xl bg-black50 px-2 py-1">
                          <Checkbox
                            checked={selected}
                            onClick={() => toggleSelectSubRole(index)}
                            className={`rounded-md border-2 border-white !bg-transparent p-1 ${
                              selected && '!bg-gold'
                            }`}
                          />
                          <span className="text-xs text-white">
                            sub role category {index + 1}
                          </span>
                        </div>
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
                                  required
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
                        {/* Assigned Zones */}
                        <FormField
                          control={control}
                          name={`subRoleCategories.${index}.assignedZones`}
                          render={({ field }) => (
                            <FormItem className="relative flex flex-col items-start rounded-lg bg-white px-3 pb-3 pt-1">
                              <FormLabel className="text-left font-normal text-gray-500">
                                Assigned Access Zones
                              </FormLabel>
                              <FormControl>
                                <div className="flex w-full justify-end gap-2">
                                  {selectedRoleItems &&
                                    accessZones?.accessZones?.map((zone) => {
                                      const isSelected = field.value?.includes(
                                        String(zone.zone_id)
                                      );
                                      return (
                                        <>
                                          <div className="flex w-full justify-between">
                                            <div className="flex gap-x-1">
                                              {selectedRoleItems?.map(
                                                (item, idx) => (
                                                  <button
                                                    key={idx}
                                                    className={cn(
                                                      'rounded border px-3 py-1 text-xs text-black',
                                                      field.value.includes(
                                                        String(item)
                                                      )
                                                        ? 'bg-gray-300'
                                                        : 'bg-white'
                                                    )}
                                                    onClick={() => {
                                                      setSelectedRoleItems(
                                                        (prev) =>
                                                          prev.filter(
                                                            (selectedItem) =>
                                                              selectedItem !==
                                                              item
                                                          )
                                                      );
                                                      const zoneId = String(
                                                        zone.zone_id
                                                      );
                                                      if (isSelected) {
                                                        field.onChange(
                                                          field.value.filter(
                                                            (id) =>
                                                              id !== zoneId
                                                          )
                                                        );
                                                      } else {
                                                        field.onChange([
                                                          ...(field.value ||
                                                            []),
                                                          zoneId
                                                        ]);
                                                      }
                                                    }}
                                                    type="button"
                                                  >
                                                    {item}
                                                  </button>
                                                )
                                              )}
                                            </div>

                                            <button
                                              className="inline-flex items-center text-lg font-medium text-gray-700"
                                              onClick={toggleSubRoleDropdown}
                                            >
                                              {isRoleOpen ? (
                                                <ChevronUp className="ml-2 h-6 w-6" />
                                              ) : (
                                                <ChevronDown className="ml-2 h-6 w-6" />
                                              )}
                                            </button>
                                          </div>
                                          {isRoleOpen && (
                                            <div className="absolute left-0 top-[68px] z-40 flex w-full flex-col rounded bg-white p-4">
                                              {accessZones?.accessZones?.map(
                                                (zone) => {
                                                  const isSelected =
                                                    field.value?.includes(
                                                      String(zone.zone_id)
                                                    );
                                                  return (
                                                    <button
                                                      key={zone.zone_id}
                                                      className={cn(
                                                        'w-fit rounded border px-3 py-1 text-xs font-medium',
                                                        isSelected
                                                          ? 'border-black'
                                                          : 'border-transparent'
                                                      )}
                                                      style={{
                                                        backgroundColor:
                                                          zone.access_zone_color ||
                                                          '#FFFFFF',
                                                        color: '#000000'
                                                      }}
                                                      onClick={() => {
                                                        setSelectedRoleItems(
                                                          (prev: any) => {
                                                            if (
                                                              !prev.includes(
                                                                zone.name
                                                              )
                                                            ) {
                                                              return [
                                                                ...prev,
                                                                zone.name
                                                              ];
                                                            }
                                                            return prev; // No changes if already present
                                                          }
                                                        );
                                                        const zoneId = String(
                                                          zone.zone_id
                                                        );
                                                        if (isSelected) {
                                                          field.onChange(
                                                            field.value.filter(
                                                              (id) =>
                                                                id !== zoneId
                                                            )
                                                          );
                                                        } else {
                                                          field.onChange([
                                                            ...(field.value ||
                                                              []),
                                                            zoneId
                                                          ]);
                                                        }
                                                      }}
                                                      type="button"
                                                    >
                                                      {zone.name}
                                                    </button>
                                                  );
                                                }
                                              )}
                                            </div>
                                          )}
                                        </>
                                      );
                                    })}
                                </div>
                              </FormControl>
                              <FormMessage>
                                {
                                  errors.subRoleCategories?.[index]
                                    ?.assignedZones?.message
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
                                  // disabled={index !== 0} // Disable for fields other than the first one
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
                    );
                  })}
                  {/* Add and Remove Buttons */}
                  <div className="mt-4  flex justify-center space-x-4">
                    <Button
                      className="min-w-[100px] bg-maroon text-white"
                      onClick={() =>
                        append({
                          subRoleCategoryName: '',
                          arabicSubRoleCategoryName: '',
                          maxIndividuals: 0,
                          supervisorName: '', // Empty for new entries
                          supervisorEmail: '', // Empty for new entries
                          assignedZones: []
                        })
                      }
                    >
                      + Add
                    </Button>
                    <Button
                      className={` min-w-[100px] bg-black40 text-black70 hover:bg-black50`}
                      onClick={() => {
                        const updatedFields = fields.filter(
                          (_, index) => !selectedSubRole.includes(index)
                        );
                        setSelectedSubRole([]);
                        form.setValue('subRoleCategories', updatedFields); // Update form values
                      }}
                      disabled={selectedSubRole.length === 0}
                    >
                      - Remove
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
          {/* Generated Form Structure Step */}
          {currentStep === 2 && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* Left side: Input fields using table */}
              <div className="rounded-lg border bg-white p-4 text-xs text-black">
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
                    {FormFields?.data.map((field, index) => (
                      <tr key={field.field_id} className="border-t">
                        <td className="px-2 py-2">
                          <p>{field.field_name}</p>
                          {index < 2 && (
                            <span className="text-xs text-gray-400">
                              As per Passport/ID
                            </span>
                          )}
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
                            } ${
                              field.is_required
                                ? 'cursor-not-allowed opacity-50'
                                : ''
                            }`}
                          >
                            {selectedFields.includes(field.field_id) ? (
                              <MinusIcon size={16} />
                            ) : (
                              <PlusIcon size={16} />
                            )}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Right side: Form Preview */}
              <div className="rounded-lg border bg-white p-6 shadow-sm">
                <h3 className="mb-4 text-center font-semibold text-gray-600">
                  FORM PREVIEW
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {FormFields?.data.map(
                    (field) =>
                      selectedFields.includes(field.field_id) &&
                      field.field_id !== 9 && (
                        <div key={field.field_id}>
                          <Input
                            label={field.field_name}
                            value={formData[field.field_name] || ''}
                            onChange={(e) =>
                              handleInputChange(
                                field.field_name,
                                e.target.value
                              )
                            }
                            className="!h-14 !w-full !rounded-lg !border !border-gray-300 !bg-white"
                          />
                          {field.field_id < 3 && (
                            <p className="text-xs text-gray-400">
                              As per Passport/ID
                            </p>
                          )}
                        </div>
                      )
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
          {/* //: TODO */}
          <div
            className={`mt-8 flex w-full justify-end  ${
              currentStep !== 0 ? 'justify-between' : 'justify-end'
            } `}
          >
            {currentStep !== 0 && (
              <Button
                className={`mr-2  bg-black40 text-black70 hover:bg-black50 `}
                onClick={discardField}
                disabled={currentStep === 0}
              >
                Discard
              </Button>
            )}
            <div className="flex items-center justify-between gap-2">
              {/* {currentStep !== 0 && ( */}
              <div>
                <Button
                  className={`mr-2  bg-black40 text-black70 hover:bg-black50 `}
                  // onClick={currentStep === 0 ? prevStep : handleSkip}
                  onClick={currentStep === 0 ? discardField : prevStep}
                >
                  {currentStep === 0 ? 'Discard' : 'Back'}
                </Button>
              </div>

              <div className="flex items-center justify-between gap-2">
                {currentStep === 1 && fields.length === 0 && (
                  <Button
                    className={`mr-2 bg-black40 text-black70 hover:bg-black50`}
                    onClick={handleSkip}
                  >
                    Skip
                  </Button>
                )}
                {currentStep === 1 && fields.length > 0 && (
                  <>
                    <Button
                      className={`mr-2 bg-black40 text-black70 hover:bg-black50`}
                      onClick={handleSkip}
                    >
                      Skip
                    </Button>
                    <Button
                      className={`bg-maroon text-white`}
                      onClick={nextStep}
                      disabled={isPending || isCreatingSubRole}
                    >
                      Next
                    </Button>
                  </>
                )}
                {currentStep === 0 && (
                  <Button className={`bg-maroon text-white`} onClick={nextStep}>
                    Next
                  </Button>
                )}
              </div>

              {/* // )} */}

              {currentStep === steps.length - 1 && (
                <Button className="bg-maroon text-white" onClick={handleCreate}>
                  Create
                </Button>
              )}
            </div>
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
                className="mt-2 bg-maroon"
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
              className="bg-maroon text-white"
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
