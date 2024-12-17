/* eslint-disable import/no-unused-modules */
/* eslint-disable max-lines */
'use client';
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
import { ChevronDown, ChevronUp, MinusIcon, PlusIcon } from 'lucide-react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import Cropper from 'react-easy-crop';
import { useFieldArray, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import ButtonLoader from '@/components/loaders/ButtonLoader';
import DiscardChangesModal from '@/components/modal/discard-changes-modal';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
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
import { RoleSteps } from '@/constants/steps';
import { useTournament } from '@/context/TournamentContext';
import { cn } from '@/lib/utils';
import Slash from '@/public/slash.svg';
import { useGetAccessZones } from '@/react-query/hooks/accessZone/useGetAccessZonesForTournament';
import { useGetAdminUsers } from '@/react-query/hooks/adminUser/useGetAllAdminUsers';
import { useGenerateForm } from '@/react-query/hooks/form/useGenerateForm';
import { useGetFormFields } from '@/react-query/hooks/formFields/useGetFormFields';
import { useCreateRoleCategory } from '@/react-query/hooks/roleCategories/useCreateRoleCategory';
import { useCreateSubRoleCategory } from '@/react-query/hooks/roleCategories/useCreateSubRoleCategory';
import { getTextColor } from '@/utils/access-zone-Text-color';
import TruncatedName from '@/utils/truncatedText';
import { validateEmail } from '@/utils/validateEmail';
import 'react-phone-input-2/lib/style.css';
import { useGetSupervisors } from '@/react-query/hooks/supervisor/useGetSupervisors';
import tick from '../../../public/tick-circle.svg';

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
  const [crop, setCrop] = useState({
    x: 0,
    y: 0
  });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [selectedFields, setSelectedFields] = useState<number[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState<Record<number, boolean>>(
    {}
  );
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const [openDropdownIndex, setOpenDropdownIndex] = useState<number | null>(
    null
  );
  const dropdownRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ulRef = useRef<HTMLUListElement | null>(null);
  const [selectedSubRole, setSelectedSubRole] = useState<number[]>([]);
  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const [selectedRoleItems, setSelectedRoleItems] = useState<
    Array<{ name: string; color: string; index: number; id: string }>
  >([]);
  const [isDiscardModalOpen, setIsDiscardModalOpen] = useState(false);
  const [subRoleNames, setSubRoleNames] = useState(['']);
  const [emailSupervisor, setEmailSupervisor] = useState(['']);
  const [filteredUsers, setFilteredUsers] =
    useState<{ name: string; email: string }[]>();
  const [dropDown, setIsDropDown] = useState('');
  const [noResults, setNoResults] = useState<number | null>(null);
  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const { data: adminsData } = useGetAdminUsers({
    token,
    tournamentId: String(tournamentId)
  });
  const admins = adminsData?.adminUsers;

  const { data: supervisorsData } = useGetSupervisors({
    token,
    tournamentId: String(tournamentId)
  });

  const supervisors = supervisorsData?.data || [];

  const { data: accessZones } = useGetAccessZones({
    tournamentId: String(tournamentId),
    token,
    status: 'active'
  });

  const { data: FormFields } = useGetFormFields();

  const [sortedFields, setSortedFields] = useState<
    Array<{
      field_id: number;
      field_name: string;
      input_type: string;
      font_weight: string;
      is_required: boolean;
    }>
  >([]);
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (ulRef.current && !ulRef.current.contains(event.target as Node)) {
        setIsDropDown('');
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        dropdownRefs.current.every(
          (ref) => ref && !ref.contains(event.target as Node)
        )
      ) {
        setOpenDropdownIndex(null);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const toggleDropdowns = (index: number) => {
    setOpenDropdownIndex((prev) => (prev === index ? null : index));
  };
  useEffect(() => {
    if (FormFields?.data) {
      const formattedFields = FormFields.data.map((field) => ({
        ...field,
        font_weight: String(field.font_weight)
      }));
      setSortedFields(formattedFields);
    }
  }, [FormFields]);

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

  const {
    mutateAsync: createRoleCategory,
    isPending,
    isSuccess
  } = useCreateRoleCategory();

  const {
    mutateAsync: createSubRole,
    isPending: isCreatingSubRole,
    isSuccess: subRoleCategorySuccess
  } = useCreateSubRoleCategory();

  const {
    mutateAsync: generateForm,
    isPending: generatingForm,
    isSuccess: formSuccess
  } = useGenerateForm();

  useEffect(() => {
    if (formSuccess) {
      router.push('/dashboard/role-categories');
      toast.success(
        'The role category and sub-role category was successfully created with a generated form.'
      );
    }
  }, [formSuccess, router]);

  useEffect(() => {
    if (isSuccess) {
      toast.success('Role category created successfully.');
    }
  }, [isSuccess]);

  useEffect(() => {
    if (subRoleCategorySuccess) {
      toast.success('Sub role categories created successfully.');
    }
  }, [subRoleCategorySuccess]);

  const steps = RoleSteps;

  let createdRoleCategoryId: React.SetStateAction<number | null>;

  const handleCreate = async () => {
    const {
      englishRoleName,
      arabicRoleName,
      assignedAdmins,
      subRoleCategories
    } = form.getValues();

    // Step 1: Validate the role category
    if (!englishRoleName) {
      toast.error('English Role Category Name is required');
      return;
    }

    // Step 2: Validate all sub-role categories before any API calls
    for (const subRole of subRoleCategories) {
      if (!subRole.maxIndividuals) {
        toast.error('Max individuals not set. Please define it.');
        return;
      }

      if (!subRole.subRoleCategoryName) {
        toast.error('English name is required for all sub-role categories');
        return;
      }

      if (subRole.supervisorEmail && !validateEmail(subRole.supervisorEmail)) {
        toast.error(
          `Invalid email format for supervisor: ${subRole.supervisorEmail}`
        );
        return;
      }

      if (!subRole.assignedZones || subRole.assignedZones.length === 0) {
        toast.error('At least one access zone is required for each sub-role.');
        return;
      }
    }

    // If validation passes, proceed with API calls
    try {
      // Step 3: Create role category
      const response = await createRoleCategory({
        token,
        tournamentId: String(tournamentId),
        engName: englishRoleName,
        arbName: arabicRoleName,
        adminIds: assignedAdmins
      });

      createdRoleCategoryId = response.data.roleCategoryId;

      // Step 4: Prepare data for sub-role categories
      const subRoleData = subRoleCategories.map((subRole) => {
        const supervisorNameParts = subRole.supervisorName.split(' ');

        return {
          engName: subRole.subRoleCategoryName,
          arbName: subRole.arabicSubRoleCategoryName || '',
          maxUsers: Number(subRole.maxIndividuals),
          supervisor: {
            firstName: supervisorNameParts[0],
            lastName: supervisorNameParts[1] || '',
            email: subRole.supervisorEmail
          },
          accessZones: subRole.assignedZones || []
        };
      });

      // Step 5: Create sub-role categories
      for (const subRole of subRoleData) {
        await createSubRole({
          token,
          roleCategoryId: createdRoleCategoryId,
          engName: subRole.engName,
          arbName: subRole.arbName,
          maxUsers: subRole.maxUsers,
          supervisor: subRole.supervisor,
          accessZones: subRole.accessZones
        });
      }

      // Step 6: Generate the form
      await handleGenerateForm();

      // Proceed to the next step
      setCurrentStep(currentStep + 1);
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : 'Error creating role and sub-role categories';
      toast.error(errorMessage);
    }
  };

  const handleGenerateForm = async () => {
    await generateForm({
      roleCategoryId: String(createdRoleCategoryId),
      formFields: selectedFields,
      token
    });
  };

  const nextStep = () => {
    setCurrentStep(currentStep + 1);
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

  const createCroppedImage = async () => {
    if (file) {
      const croppedUrl = URL.createObjectURL(file);
      setCroppedImage(croppedUrl);
      setIsModalOpen(false);
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setFile(null);
    setCrop({
      x: 0,
      y: 0
    });
    setZoom(1);
    setRotation(0);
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

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  const toggleSubRoleDropdown = (index: number) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const discardField = () => {
    router.back();
  };

  const toggleSelectSubRole = (index: number) => {
    setSelectedSubRole((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const handleNameEmail = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: string,
    index: number
  ) => {
    const value = e.target.value;
    setNoResults(index); // Track where no results were found

    if (type === 'name') {
      const updatedNames = [...subRoleNames];
      updatedNames[index] = value; // Update only the specific name input at the given index
      setSubRoleNames(updatedNames);
      setIsDropDown('name');

      // Filter users based on name
      const filtered = supervisors.filter((user) =>
        user.name.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredUsers(filtered);

      // Update the name in the form state
      form.setValue(`subRoleCategories.${index}.supervisorName`, value);

      // When a name is selected, also populate the corresponding email
      const selectedSupervisor = supervisors.find(
        (user) => user.name.toLowerCase() === value.toLowerCase()
      );

      if (selectedSupervisor) {
        const updatedEmails = [...emailSupervisor];
        updatedEmails[index] = selectedSupervisor.email;
        setEmailSupervisor(updatedEmails);

        // Update email in form state
        form.setValue(
          `subRoleCategories.${index}.supervisorEmail`,
          selectedSupervisor.email
        );
      }
    } else if (type === 'email') {
      const updatedEmails = [...emailSupervisor];
      updatedEmails[index] = value; // Update only the specific email input at the given index
      setEmailSupervisor(updatedEmails);
      setIsDropDown('email');

      // Filter users based on email
      const filtered = supervisors.filter((user) =>
        user.email.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredUsers(filtered);

      // Update the email in the form state
      form.setValue(`subRoleCategories.${index}.supervisorEmail`, value);

      // When an email is selected, also populate the corresponding name
      const selectedSupervisor = supervisors.find(
        (user) => user.email.toLowerCase() === value.toLowerCase()
      );

      if (selectedSupervisor) {
        const updatedNames = [...subRoleNames];
        updatedNames[index] = selectedSupervisor.name;
        setSubRoleNames(updatedNames);

        // Update name in form state
        form.setValue(
          `subRoleCategories.${index}.supervisorName`,
          selectedSupervisor.name
        );
      }
    }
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
                        onChange={(e) => {
                          const value = e.target.value;
                          const arabicRegex = /^[\u0600-\u06FF\s]+$/;
                      
                          if (value === '' || arabicRegex.test(value)) {
                            field.onChange(value);
                          } else {
                            toast.error('Only Arabic text is allowed for Arabic Role Category Name'); 
                          }
                        }}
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
                      <div ref={dropdownRef}>
                        <div className="flex items-start justify-between">
                          <div className="flex max-w-full justify-between overflow-y-auto">
                            <div
                              className="scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 max-h-[100px] w-full cursor-grab  active:cursor-grabbing"
                              onMouseDown={(e) => {
                                const ele = e.currentTarget;
                                const pos = {
                                  left: ele.scrollLeft,
                                  x: e.clientX
                                };

                                const mouseMoveHandler = (e: MouseEvent) => {
                                  const dx = e.clientX - pos.x;
                                  ele.scrollLeft = pos.left - dx;
                                };

                                const mouseUpHandler = () => {
                                  document.removeEventListener(
                                    'mousemove',
                                    mouseMoveHandler
                                  );
                                  document.removeEventListener(
                                    'mouseup',
                                    mouseUpHandler
                                  );
                                };
                                document.addEventListener(
                                  'mousemove',
                                  mouseMoveHandler
                                );
                                document.addEventListener(
                                  'mouseup',
                                  mouseUpHandler
                                );
                              }}
                            >
                              <div className="flex  flex-wrap gap-2 pb-2 pr-4">
                                {admins?.map((admin) => {
                                  if (selectedItems.includes(admin.user_id)) {
                                    return (
                                      <button
                                        key={admin.user_id}
                                        className={cn(
                                          'w-[120px] !text-nowrap rounded border px-3 py-1 text-xs text-black',
                                          field.value.includes(String(admin))
                                            ? 'bg-white'
                                            : 'bg-gray-300'
                                        )}
                                        onClick={() => {
                                          setSelectedItems((prev) =>
                                            prev.filter(
                                              (selectedItem) =>
                                                selectedItem !== admin.user_id
                                            )
                                          );
                                          field.onChange(
                                            field.value.filter(
                                              (id) =>
                                                id !== String(admin.user_id)
                                            )
                                          );
                                        }}
                                        type="button"
                                      >
                                        <TruncatedName
                                          name={admin.first_name}
                                          maxLength={20}
                                        />
                                      </button>
                                    );
                                  }
                                })}
                              </div>
                            </div>
                          </div>

                          {isOpen && (
                            <div className="absolute left-0 top-[85%] z-40 flex w-full flex-col justify-start gap-y-4 rounded-xl bg-white p-3 ">
                              {admins?.slice(0).map((admin) => {
                                const fullName = `${admin.first_name} ${admin.last_name}`;
                                return (
                                  <button
                                    key={admin.user_id}
                                    className={cn(
                                      ' w-full rounded px-3 py-1 text-start text-xs text-black',
                                      field.value.includes(
                                        String(admin.user_id)
                                      )
                                        ? 'bg-gray-300'
                                        : 'bg-white'
                                    )}
                                    onClick={() => {
                                      const adminId = String(admin.user_id);

                                      if (field.value.includes(adminId)) {
                                        field.onChange(
                                          field.value.filter(
                                            (id) => id !== adminId
                                          )
                                        );

                                        setSelectedItems((prev) =>
                                          prev.filter(
                                            (item) => item !== admin.user_id
                                          )
                                        );
                                      } else {
                                        field.onChange([
                                          ...field.value,
                                          adminId
                                        ]);

                                        setSelectedItems((prev: any) => {
                                          if (!prev.includes(admin.user_id)) {
                                            return [...prev, admin.user_id];
                                          }
                                          return prev;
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
                    className="bg-maroon text-white hover:bg-darkmaroon"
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
                  {fields.map((fields, index) => {
                    const selected = selectedSubRole.includes(index);
                    return (
                      <div
                        key={fields.id}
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
                                  className="mt-1"
                                  label="Arabic Sub-Role Category Name"
                                  placeholder="دعم تكنولوجيا المعلومات"
                                  {...field}
                                  onChange={(e) => {
                                    const value = e.target.value;
                                    const arabicRegex = /^[\u0600-\u06FF\s]+$/;
                                
                                    if (value === '' || arabicRegex.test(value)) {
                                      field.onChange(value);
                                    } else {
                                      toast.error('Only Arabic text is allowed for Arabic Sub-Role Category Name'); // Validation feedback
                                    }
                                  }}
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
                                  onChange={(e) => {
                                    const value = parseInt(e.target.value, 10);
                                    field.onChange(
                                      isNaN(value) || value < 0 ? 0 : value
                                    );
                                  }}
                                  onBlur={(e) => {
                                    const value = parseInt(e.target.value, 10);

                                    if (isNaN(value) || value < 0) {
                                      field.onChange(0);
                                    }
                                  }}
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
                            <FormItem className="relative  flex  w-full flex-col items-start  rounded-lg bg-white px-3 pb-3 pt-1">
                              <FormLabel className="text-left font-normal text-gray-500">
                                Assigned Access Zones
                              </FormLabel>
                              <FormControl>
                                <div
                                  ref={(el) =>
                                    (dropdownRefs.current[index] = el)
                                  }
                                  className="flex w-full items-start justify-between gap-2"
                                >
                                  <div className="flex max-w-full justify-between overflow-y-auto">
                                    <div
                                      className="scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 max-h-[100px] w-full cursor-grab overflow-y-auto active:cursor-grabbing"
                                      onMouseDown={(e) => {
                                        const ele = e.currentTarget;
                                        const pos = {
                                          left: ele.scrollLeft,
                                          x: e.clientX
                                        };

                                        const mouseMoveHandler = (
                                          e: MouseEvent
                                        ) => {
                                          const dx = e.clientX - pos.x;
                                          ele.scrollLeft = pos.left - dx;
                                        };

                                        const mouseUpHandler = () => {
                                          document.removeEventListener(
                                            'mousemove',
                                            mouseMoveHandler
                                          );
                                          document.removeEventListener(
                                            'mouseup',
                                            mouseUpHandler
                                          );
                                        };

                                        document.addEventListener(
                                          'mousemove',
                                          mouseMoveHandler
                                        );
                                        document.addEventListener(
                                          'mouseup',
                                          mouseUpHandler
                                        );
                                      }}
                                    >
                                      <div className="flex max-h-[100px] w-full flex-wrap gap-3 overflow-y-auto pb-2 pr-4">
                                        {selectedRoleItems
                                          .filter(
                                            (item) => item.id === fields.id
                                          )
                                          .map((item, idx) => (
                                            <div
                                              onClick={() => {
                                                setSelectedRoleItems((prev) =>
                                                  prev.filter(
                                                    (prevItem) =>
                                                      !(
                                                        prevItem.name ===
                                                          item.name &&
                                                        prevItem.id ===
                                                          fields.id
                                                      )
                                                  )
                                                );

                                                const zoneId =
                                                  accessZones?.accessZones?.find(
                                                    (zone) =>
                                                      zone.name === item.name
                                                  )?.zone_id;

                                                if (zoneId) {
                                                  const currentValue =
                                                    Array.isArray(field.value)
                                                      ? field.value
                                                      : [];

                                                  const updatedZones =
                                                    currentValue.filter(
                                                      (id) =>
                                                        id !== String(zoneId)
                                                    );

                                                  field.onChange(updatedZones);
                                                }
                                              }}
                                              key={idx}
                                              className="flex items-center"
                                            >
                                              <span
                                                className="cursor-pointer whitespace-nowrap text-xs"
                                                style={{
                                                  backgroundColor: item.color,
                                                  color: getTextColor(
                                                    String(item.color)
                                                  ),
                                                  padding: '4px 8px',
                                                  borderRadius: '4px',
                                                  margin: '2px',
                                                  border: '1px solid #ccc',
                                                  display: 'inline-block',
                                                  width: 120
                                                }}
                                              >
                                                <TruncatedName
                                                  name={item.name}
                                                />
                                              </span>
                                            </div>
                                          ))}
                                      </div>
                                    </div>
                                  </div>
                                  {openDropdownIndex === index && (
                                    <div className="absolute left-0 top-[110%] z-40 flex w-full flex-col gap-y-4  rounded-lg bg-white p-4">
                                      {accessZones?.accessZones?.map(
                                        (zone, zoneIndex) => {
                                          const isSelected =
                                            field.value?.includes(
                                              String(zone.zone_id)
                                            );

                                          return (
                                            <button
                                              key={zone.zone_id}
                                              className={cn(
                                                'relative w-full rounded border px-3 py-1 text-xs font-medium',
                                                isSelected
                                                  ? 'border-black'
                                                  : 'border-transparent'
                                              )}
                                              style={{
                                                backgroundColor:
                                                  zone.access_zone_color ||
                                                  '#FFFFFF',
                                                color: getTextColor(
                                                  String(
                                                    zone.access_zone_color ||
                                                      '#FFFFFF'
                                                  )
                                                ),
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '4px',
                                                boxShadow:
                                                  '0 4px 8px rgba(0, 0, 0, 0.15)'
                                              }}
                                              onClick={() => {
                                                setSelectedRoleItems(
                                                  (prev: any) => {
                                                    const exists = prev.some(
                                                      (item: any) =>
                                                        item.id === fields.id &&
                                                        item.name === zone.name
                                                    );

                                                    if (exists) {
                                                      return prev.filter(
                                                        (item: any) =>
                                                          !(
                                                            item.id ===
                                                              fields.id &&
                                                            item.name ===
                                                              zone.name
                                                          )
                                                      );
                                                    } else {
                                                      return [
                                                        ...prev,
                                                        {
                                                          id: String(
                                                            fields?.id
                                                          ),
                                                          name: zone.name,
                                                          color:
                                                            zone.access_zone_color ||
                                                            '#FFFFFF',
                                                          index: zoneIndex + 1
                                                        }
                                                      ];
                                                    }
                                                  }
                                                );

                                                const zoneId = String(
                                                  zone.zone_id
                                                );

                                                if (isSelected) {
                                                  field.onChange(
                                                    field.value.filter(
                                                      (id) => id !== zoneId
                                                    )
                                                  );
                                                } else {
                                                  field.onChange([
                                                    ...(field.value || []),
                                                    zoneId
                                                  ]);
                                                }
                                                setOpenDropdowns((prev) => ({
                                                  ...prev,
                                                  [index]: false
                                                }));
                                              }}
                                              type="button"
                                            >
                                              {zone.name}
                                              {isSelected && (
                                                <span
                                                  className="absolute right-1 top-1 cursor-pointer text-red-500"
                                                  style={{ fontSize: '12px' }}
                                                >
                                                  ✖
                                                </span>
                                              )}
                                            </button>
                                          );
                                        }
                                      )}
                                    </div>
                                  )}

                                  <button
                                    className="inline-flex items-center  text-lg font-medium text-gray-700"
                                    onClick={() => {
                                      toggleSubRoleDropdown(index);
                                      toggleDropdowns(index);
                                    }}
                                  >
                                    {openDropdowns[index] ? (
                                      <ChevronUp className="ml-2 h-6 w-6" />
                                    ) : (
                                      <ChevronDown className="ml-2 h-6 w-6" />
                                    )}
                                  </button>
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
                          render={({ field }) => {
                            const handleSelectUser = (
                              user: any,
                              index: number
                            ) => {
                              if (dropDown === 'name') {
                                const updatedNames = [...subRoleNames];
                                updatedNames[index] = user.name;
                                setSubRoleNames(updatedNames);
                                form.setValue(
                                  `subRoleCategories.${index}.supervisorName`,
                                  user.name
                                );

                                // Populate the corresponding email when a name is selected
                                const updatedEmails = [...emailSupervisor];
                                updatedEmails[index] = user.email;
                                setEmailSupervisor(updatedEmails);
                                form.setValue(
                                  `subRoleCategories.${index}.supervisorEmail`,
                                  user.email
                                );
                              } else if (dropDown === 'email') {
                                const updatedEmails = [...emailSupervisor];
                                updatedEmails[index] = user.email;
                                setEmailSupervisor(updatedEmails);
                                form.setValue(
                                  `subRoleCategories.${index}.supervisorEmail`,
                                  user.email
                                );

                                // Populate the corresponding name when an email is selected
                                const updatedNames = [...subRoleNames];
                                updatedNames[index] = user.name;
                                setSubRoleNames(updatedNames);
                                form.setValue(
                                  `subRoleCategories.${index}.supervisorName`,
                                  user.name
                                );
                              }

                              // Close the dropdown after selection
                              setIsDropDown('');
                            };

                            return (
                              <FormItem>
                                <FormControl>
                                  <div className="relative">
                                    <Input
                                      className="mt-1"
                                      label="Name of Supervisor"
                                      placeholder="Jason Stephen"
                                      {...field}
                                      value={subRoleNames[index]}
                                      onChange={(e) =>
                                        handleNameEmail(e, 'name', index)
                                      }
                                    />

                                    {dropDown === 'name' &&
                                      noResults === index &&
                                      filteredUsers &&
                                      filteredUsers.length > 0 && (
                                        <ul
                                          ref={ulRef}
                                          className="absolute z-40 mt-1 max-h-40 w-full overflow-y-auto rounded-lg border bg-white shadow-lg"
                                        >
                                          {filteredUsers.map((user, idx) => (
                                            <li
                                              key={idx}
                                              className="cursor-pointer p-2 text-left text-black hover:bg-gray-100"
                                              onClick={() =>
                                                handleSelectUser(user, index)
                                              }
                                            >
                                              {user?.name}
                                            </li>
                                          ))}
                                          {filteredUsers.length === 0 && (
                                            <li className="p-2 text-gray-500">
                                              No Individual found
                                            </li>
                                          )}
                                        </ul>
                                      )}
                                    <button
                                      className=" absolute  right-3 top-2  inline-flex items-center  text-lg font-medium text-gray-700"
                                      onClick={() => {
                                        setNoResults(index);
                                        setIsDropDown('name');
                                      }}
                                    >
                                      {dropDown === 'name' &&
                                      noResults === index ? (
                                        <ChevronUp className="ml-2 h-6 w-6" />
                                      ) : (
                                        <ChevronDown className="ml-2 h-6 w-6" />
                                      )}
                                    </button>
                                  </div>
                                </FormControl>
                                <FormMessage>
                                  {
                                    errors.subRoleCategories?.[index]
                                      ?.supervisorName?.message
                                  }
                                </FormMessage>
                              </FormItem>
                            );
                          }}
                        />

                        {/* Supervisor Email */}
                        <FormField
                          control={control}
                          name={`subRoleCategories.${index}.supervisorEmail`}
                          render={({ field }) => {
                            const handleSelectUser = (
                              user: any,
                              index: number
                            ) => {
                              if (dropDown === 'name') {
                                const updatedNames = [...subRoleNames];
                                updatedNames[index] = user.name;
                                setSubRoleNames(updatedNames);
                                form.setValue(
                                  `subRoleCategories.${index}.supervisorName`,
                                  user.name
                                );

                                // Populate the corresponding email when a name is selected
                                const updatedEmails = [...emailSupervisor];
                                updatedEmails[index] = user.email;
                                setEmailSupervisor(updatedEmails);
                                form.setValue(
                                  `subRoleCategories.${index}.supervisorEmail`,
                                  user.email
                                );
                              } else if (dropDown === 'email') {
                                const updatedEmails = [...emailSupervisor];
                                updatedEmails[index] = user.email;
                                setEmailSupervisor(updatedEmails);
                                form.setValue(
                                  `subRoleCategories.${index}.supervisorEmail`,
                                  user.email
                                );

                                // Populate the corresponding name when an email is selected
                                const updatedNames = [...subRoleNames];
                                updatedNames[index] = user.name;
                                setSubRoleNames(updatedNames);
                                form.setValue(
                                  `subRoleCategories.${index}.supervisorName`,
                                  user.name
                                );
                              }

                              // Close the dropdown after selection
                              setIsDropDown('');
                            };

                            return (
                              <FormItem>
                                <FormControl>
                                  <div className="relative">
                                    <Input
                                      type="email"
                                      className="mt-1"
                                      label="Email Address of Supervisor"
                                      placeholder="jstephen@novalabs-qa.com"
                                      {...field}
                                      value={emailSupervisor[index]}
                                      onChange={(e) =>
                                        handleNameEmail(e, 'email', index)
                                      }
                                    />

                                    {dropDown === 'email' &&
                                      noResults === index &&
                                      filteredUsers &&
                                      filteredUsers.length > 0 && (
                                        <ul
                                          ref={ulRef}
                                          className="absolute z-40 mt-1 max-h-40 w-full overflow-y-auto rounded-lg border bg-white shadow-lg"
                                        >
                                          {filteredUsers.map((user, idx) => (
                                            <li
                                              key={idx}
                                              className="cursor-pointer p-2 text-left text-black hover:bg-gray-100"
                                              onClick={() =>
                                                handleSelectUser(user, index)
                                              }
                                            >
                                              {user?.email}
                                            </li>
                                          ))}
                                          {filteredUsers.length === 0 && (
                                            <li className="p-2 text-gray-500">
                                              No Individual found
                                            </li>
                                          )}
                                        </ul>
                                      )}
                                    <button
                                      className=" absolute  right-3 top-2  inline-flex items-center  text-lg font-medium text-gray-700"
                                      onClick={() => {
                                        setNoResults(index);
                                        setIsDropDown('email');
                                      }}
                                    >
                                      {dropDown === 'email' &&
                                      noResults === index ? (
                                        <ChevronUp className="ml-2 h-6 w-6" />
                                      ) : (
                                        <ChevronDown className="ml-2 h-6 w-6" />
                                      )}
                                    </button>
                                  </div>
                                </FormControl>
                                <FormMessage>
                                  {
                                    errors.subRoleCategories?.[index]
                                      ?.supervisorEmail?.message
                                  }
                                </FormMessage>
                              </FormItem>
                            );
                          }}
                        />
                      </div>
                    );
                  })}
                  {/* Add and Remove Buttons */}
                  <div className="mt-4  flex justify-center space-x-4">
                    <Button
                      className="bg-maroon text-white hover:bg-darkmaroon"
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
                      + Add
                    </Button>

                    <Button
                      className={` min-w-[100px] bg-black40 text-black70 hover:bg-black50`}
                      onClick={() => {
                        selectedSubRole.forEach((index) => {
                          remove(index);
                        });

                        setSelectedSubRole([]);

                        const updatedFields = fields.filter(
                          (_, index) => !selectedSubRole.includes(index)
                        );
                        form.setValue('subRoleCategories', updatedFields);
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
                  {sortedFields.map((field) => {
                    const isArabicName = ['First Name', 'Last Name'].includes(
                      field.field_name
                    );
                    const displayFieldName = isArabicName
                      ? `English ${field.field_name}`
                      : field.field_name;
                    const isSelectedField =
                      selectedFields.includes(field.field_id) &&
                      field.field_id !== 7;

                    return isSelectedField ? (
                      <div key={field.field_id}>
                        <Input
                          label={displayFieldName}
                          value={formData[field.field_name] || ''}
                          onChange={(e) =>
                            handleInputChange(field.field_name, e.target.value)
                          }
                          disabled
                          className="!h-14 !w-full !rounded-lg !border !border-gray-300 !bg-white"
                        />
                        {field.field_id < 3 && (
                          <p className="text-xs text-gray-400">
                            As per Passport/IDs
                          </p>
                        )}
                      </div>
                    ) : null;
                  })}
                </div>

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
              </div>
            </div>
          )}
          <div
            className={`mt-8 flex w-full justify-end  ${
              currentStep !== 0 ? 'justify-between' : 'justify-end'
            } `}
          >
            {currentStep !== 0 && (
              <Button
                className={`mr-2  bg-black40 text-black70 hover:bg-black50 `}
                onClick={() => setIsDiscardModalOpen(true)}
              >
                Discard
              </Button>
            )}
            <div className="flex items-center justify-between gap-2">
              <div>
                <Button
                  className={`mr-2  bg-black40 text-black70 hover:bg-black50 `}
                  onClick={
                    currentStep === 0
                      ? () => setIsDiscardModalOpen(true)
                      : prevStep
                  }
                >
                  {currentStep === 0 ? 'Discard' : 'Back'}
                </Button>
              </div>

              <div className="flex items-center justify-between gap-2">
                {currentStep === 1 && fields.length === 0 && (
                  <Button
                    className="mr-2 bg-black40 text-black70 hover:bg-black50"
                    onClick={handleSkip}
                  >
                    Skip
                  </Button>
                )}
                {currentStep === 1 && fields.length > 0 && (
                  <>
                    <Button
                      className="mr-2 bg-black40 text-black70 hover:bg-black50"
                      onClick={handleSkip}
                    >
                      Skip
                    </Button>
                    <Button
                      className="bg-maroon text-white"
                      onClick={nextStep}
                      disabled={isPending || isCreatingSubRole}
                    >
                      {isCreatingSubRole ? <ButtonLoader /> : 'Next'}
                    </Button>
                  </>
                )}
                {currentStep === 0 && (
                  <Button
                    className="bg-maroon text-white"
                    onClick={nextStep}
                    disabled={isPending}
                  >
                    {isPending ? <ButtonLoader /> : 'Next'}
                  </Button>
                )}
              </div>

              {currentStep === steps.length - 1 && (
                <Button
                  className="bg-maroon text-white"
                  onClick={handleCreate}
                  disabled={isCreatingSubRole || isPending || generatingForm}
                >
                  {isCreatingSubRole || isPending || generatingForm ? (
                    <ButtonLoader />
                  ) : (
                    'Create'
                  )}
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
                onValueChange={(value: React.SetStateAction<number>[]) => setZoom(value[0])}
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
                onValueChange={(value: React.SetStateAction<number>[]) => setRotation(value[0])}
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
      {/* Discard Changes Modal */}
      <DiscardChangesModal
        isModalOpen={isDiscardModalOpen}
        closeModal={() => setIsDiscardModalOpen(false)}
        handleDiscard={discardField}
        entityName="Role Category"
      />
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
  const isArabicName = ['First Name', 'Last Name'].includes(field.field_name);
  const displayFieldName = isArabicName
    ? `English ${field.field_name}`
    : field.field_name;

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
          <p>{displayFieldName}</p>
          {field.field_id < 3 && (
            <span className="text-xs text-gray-400">As per Passport/ID</span>
          )}
        </div>
      </td>
      <td className="px-2 py-2">{field.input_type}</td>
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
