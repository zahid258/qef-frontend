// 'use client';
// import { CustomUser } from '@/auth.config';
// import { Button } from '@/components/ui/button';
// import {
//   Dialog,
//   DialogContent,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle
// } from '@/components/ui/dialog';
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage
// } from '@/components/ui/form';
// import { Input } from '@/components/ui/input';
// import { Slider } from '@/components/ui/slider';
// import { useTournament } from '@/context/TournamentContext';
// import { cn } from '@/lib/utils';
// import { useGetAccessZones } from '@/react-query/hooks/accessZone/useGetAccessZonesForTournament';
// import { useGetAdminUsers } from '@/react-query/hooks/adminUser/useGetAllAdminUsers';
// import { useGetFormFields } from '@/react-query/hooks/formFields/useGetFormFields';
// import { useCreateRoleCategory } from '@/react-query/hooks/roleCategories/useCreateRoleCategory';
// import { useCreateSubRoleCategory } from '@/react-query/hooks/roleCategories/useCreateSubRoleCategory';
// import { MinusIcon, PlusIcon } from 'lucide-react';
// import { useSession } from 'next-auth/react';
// import { useRouter } from 'next/navigation';
// import { useEffect, useState } from 'react';
// import Cropper from 'react-easy-crop';
// import { useFieldArray, useForm } from 'react-hook-form';
// import toast from 'react-hot-toast';
// import 'react-phone-input-2/lib/style.css';

// interface SubRoleCategory {
//   subRoleCategoryName: string;
//   arabicSubRoleCategoryName: string;
//   maxIndividuals: number;
//   supervisorName: string;
//   supervisorEmail: string;
//   assignedZones: string[];
// }

// interface RoleCategoryFormValues {
//   englishRoleName: string;
//   arabicRoleName: string;
//   assignedAdmins: string[];
//   subRoleCategories: SubRoleCategory[];
// }

// const StaticFormFields = [
//   {
//     field_id: 1,
//     field_name: 'First Name',
//     input_type: 'text',
//     font_weight: 'bold'
//   },
//   {
//     field_id: 2,
//     field_name: 'Last Name',
//     input_type: 'text',
//     font_weight: 'bold'
//   },
//   {
//     field_id: 3,
//     field_name: 'Email',
//     input_type: 'email',
//     font_weight: 'normal'
//   },
//   {
//     field_id: 4,
//     field_name: 'Phone Number',
//     input_type: 'tel',
//     font_weight: 'normal'
//   }
// ];

// export const CreateRoleCategory: React.FC = () => {
//   const form = useForm<RoleCategoryFormValues>({
//     defaultValues: {
//       englishRoleName: '',
//       arabicRoleName: '',
//       assignedAdmins: [],
//       subRoleCategories: []
//     },
//     mode: 'onChange'
//   });

//   const {
//     control,
//     formState: { errors }
//   } = form;

//   const { fields, append, remove } = useFieldArray({
//     control,
//     name: 'subRoleCategories'
//   });

//   const router = useRouter();
//   const { tournamentId } = useTournament();

//   const [currentStep, setCurrentStep] = useState(0);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [file, setFile] = useState<File | null>(null);
//   const [croppedImage, setCroppedImage] = useState<string | null>(null);
//   const [crop, setCrop] = useState({ x: 0, y: 0 });
//   const [zoom, setZoom] = useState(1);
//   const [rotation, setRotation] = useState(0);
//   const [formData, setFormData] = useState<Record<string, string>>({});
//   const [roleCategoryId, setRoleCategoryId] = useState<number | null>(null);
//   const [selectedFields, setSelectedFields] = useState<number[]>([]);

//   const { data: session } = useSession();
//   const user = session?.user as CustomUser;
//   const token = user?.token;
//   const loggedInUserEmail = user?.email;

//   const { data: adminsData } = useGetAdminUsers({ token });
//   const admins = adminsData?.adminUsers;

//   const filteredAdmins = admins?.filter(
//     (admin) => admin.email !== loggedInUserEmail
//   );

//   const { data: accessZones } = useGetAccessZones({
//     tournamentId: String(tournamentId),
//     token
//   });

//   const { data: FormFields } = useGetFormFields();

//   const {
//     mutateAsync: createRoleCategory,
//     isPending,
//     isSuccess,
//     isError,
//     error
//   } = useCreateRoleCategory();

//   const {
//     mutateAsync: createSubRole,
//     isPending: isCreatingSubRole,
//     isError: subRoleCategoryFail,
//     isSuccess: subRoleCategorySuccess,
//     error: subRoleCategoryError
//   } = useCreateSubRoleCategory();

//   useEffect(() => {
//     if (isSuccess) {
//       toast.success('Role category created successfully.');
//     }

//     if (isError) {
//       toast.error('Failed to create role category.');
//     }
//   }, [isError, isSuccess]);

//   useEffect(() => {
//     if (subRoleCategorySuccess) {
//       toast.success('Sub role categories created successfully.');
//     }

//     if (subRoleCategoryFail) {
//       toast.error('Failed to creat sub role categories.');
//     }
//   }, [subRoleCategoryFail, subRoleCategorySuccess]);

//   const steps = [
//     'General Information',
//     'Sub-Role Categories',
//     'Generated Form Structure'
//   ];

//   const handleCreate = () => {
//     router.push('/dashboard/role-categories');
//     toast.success(
//       'The role category and sub-role category was successfully created with a generated form.'
//     );
//   };

//   const nextStep = async () => {
//     if (currentStep === 0) {
//       // Handle creating role category on the first step
//       const { englishRoleName, arabicRoleName, assignedAdmins } =
//         form.getValues();

//       // Call createRoleCategory and wait for it to complete
//       try {
//         // Use await to wait for the promise to resolve
//         // const response = await createRoleCategory({
//         //   token,
//         //   tournamentId: String(tournamentId),
//         //   engName: englishRoleName,
//         //   arbName: arabicRoleName,
//         //   adminIds: assignedAdmins
//         // });

//         // // If the API call is successful, store the roleCategoryId
//         // setRoleCategoryId(response.data.roleCategoryId); // Store the ID

//         // Go to the next step
//         setCurrentStep(currentStep + 1);
//       } catch (err) {
//         console.error('Error creating role category:', err);
//         toast.error('Error creating role category');
//       }
//     } else if (currentStep === 1) {
//       const { subRoleCategories } = form.getValues(); // Get all subRoleCategories from form

//       // Map through each subRoleCategory and adjust accordingly
//       const subRoleData = subRoleCategories.map((subRole) => {
//         // Split the supervisorName into first and last name
//         const [firstName, lastName = ''] = subRole.supervisorName.split(' '); // Default lastName to an empty string if not provided

//         return {
//           engName: subRole.subRoleCategoryName,
//           arbName: subRole.arabicSubRoleCategoryName,
//           maxUsers: Number(subRole.maxIndividuals), // Ensure maxUsers is a number
//           supervisor: {
//             firstName, // Use the split firstName
//             lastName, // Use the split lastName
//             email: subRole.supervisorEmail
//           },
//           accessZones: subRole.assignedZones // Access zones remains unchanged
//         };
//       });

//       try {
//         const roleCategoryIdToUse =
//           roleCategoryId !== null ? roleCategoryId : 0;

//         for (const subRole of subRoleData) {
//           // Call createSubRole to create the sub-role category for each item
//           await createSubRole({
//             token,
//             roleCategoryId: roleCategoryIdToUse, // Use the roleCategoryId created in step 0
//             engName: subRole.engName,
//             arbName: subRole.arbName,
//             maxUsers: subRole.maxUsers,
//             supervisor: subRole.supervisor, // Split supervisor's name
//             accessZones: subRole.accessZones
//           });
//         }

//         // If all API calls are successful, go to the next step
//         setCurrentStep(currentStep + 1);
//       } catch (err) {
//         console.error('Error creating sub-role category:', err);
//         // Handle error (you could show a toast or set an error state)
//       }
//     } else if (currentStep < steps.length - 1) {
//       // Just move to the next step for other steps
//       setCurrentStep(currentStep + 1);
//     }
//   };

//   const prevStep = () => {
//     if (currentStep > 0) {
//       setCurrentStep(currentStep - 1);
//     }
//   };

//   // Handle file selection
//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const selectedFile = e.target.files?.[0];
//     if (selectedFile) {
//       setFile(selectedFile);
//       setIsModalOpen(true); // Open the cropping modal
//     }
//   };

//   // Simulating crop confirmation (for now, just using the original image URL)
//   const createCroppedImage = async () => {
//     if (file) {
//       const croppedUrl = URL.createObjectURL(file);
//       setCroppedImage(croppedUrl);
//       setIsModalOpen(false);
//     }
//   };

//   const handleModalClose = () => {
//     setIsModalOpen(false);
//     setFile(null); // Clear file when modal is closed
//     setCrop({ x: 0, y: 0 }); // Reset crop state
//     setZoom(1); // Reset zoom
//     setRotation(0); // Reset rotation
//   };

//   const handleInputChange = (field: string, value: string) => {
//     setFormData((prevData) => ({ ...prevData, [field]: value }));
//   };

//   useEffect(() => {
//     if (FormFields?.data) {
//       const allFieldIds = FormFields.data.map((field) => field.field_id);
//       setSelectedFields(allFieldIds);
//     }
//   }, [FormFields]);

//   const handleToggleField = (fieldId: number) => {
//     setSelectedFields((prev) =>
//       prev.includes(fieldId)
//         ? prev.filter((id) => id !== fieldId)
//         : [...prev, fieldId]
//     );
//   };

//   return (
//     <div className="mx-auto">
//       {/* Stepper */}
//       <div className="mb-8 flex items-center justify-between">
//         <p className="mr-3 text-sm text-black">Create New Role Category</p>
//         {steps.map((step, index) => (
//           <div key={index} className="flex items-center">
//             <div
//               className={cn(
//                 'flex size-8 min-w-8 items-center justify-center rounded-full',
//                 currentStep === index
//                   ? 'bg-red-600 text-white'
//                   : 'bg-white text-black'
//               )}
//             >
//               {index + 1}
//             </div>
//             <span className="ml-2 text-xs text-black">{step}</span>
//             {index < steps.length - 1 && (
//               <div className="mx-4 w-16 border-t-4 border-white" />
//             )}
//           </div>
//         ))}
//       </div>

//       <Form {...form}>
//         <form
//           onSubmit={form.handleSubmit((data) => {
//             console.log(data);
//           })}
//           className="space-y-8"
//         >
//           {/* General Information Step */}
//           {currentStep === 0 && (
//             <>
//               {/* English Role Category Name */}
//               <FormField
//                 control={control}
//                 name="englishRoleName"
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormControl>
//                       <Input
//                         required
//                         className="mt-1"
//                         label="English Role Category Name"
//                         placeholder="IT Support"
//                         {...field}
//                       />
//                     </FormControl>
//                     <FormMessage>{errors.englishRoleName?.message}</FormMessage>
//                   </FormItem>
//                 )}
//               />

//               {/* Arabic Role Category Name */}
//               <FormField
//                 control={control}
//                 name="arabicRoleName"
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormControl>
//                       <Input
//                         required
//                         className="mt-1"
//                         label="Arabic Role Category Name"
//                         placeholder="دعم تكنولوجيا المعلومات"
//                         {...field}
//                       />
//                     </FormControl>
//                     <FormMessage>{errors.arabicRoleName?.message}</FormMessage>
//                   </FormItem>
//                 )}
//               />

//               {/* Assigned Admins */}
//               <FormField
//                 control={control}
//                 name="assignedAdmins"
//                 render={({ field }) => (
//                   <FormItem className="rounded-lg bg-white p-3">
//                     <FormLabel className="font-normal text-gray-500">
//                       Assigned Admins
//                     </FormLabel>
//                     <FormControl>
//                       <div className="flex flex-wrap gap-2">
//                         {filteredAdmins?.map((admin) => {
//                           const fullName = `${admin.first_name} ${admin.last_name}`; // Combine first and last name

//                           return (
//                             <button
//                               key={admin.user_id} // Use admin's unique identifier
//                               className={cn(
//                                 'rounded border px-3 py-1 text-xs text-black',
//                                 field.value.includes(String(admin.user_id)) // Check if admin is selected
//                                   ? 'bg-gray-300' // Highlight selected admin
//                                   : 'bg-white'
//                               )}
//                               onClick={() => {
//                                 const adminId = String(admin.user_id); // Ensure ID is a string
//                                 if (field.value.includes(adminId)) {
//                                   // If yes, remove it from the selection
//                                   field.onChange(
//                                     field.value.filter((id) => id !== adminId)
//                                   );
//                                 } else {
//                                   // If no, add it to the selection
//                                   field.onChange([...field.value, adminId]);
//                                 }
//                               }}
//                               type="button"
//                             >
//                               {fullName} {/* Display the full name */}
//                             </button>
//                           );
//                         })}
//                       </div>
//                     </FormControl>
//                     <FormMessage>{errors.assignedAdmins?.message}</FormMessage>
//                   </FormItem>
//                 )}
//               />
//             </>
//           )}
//           {/* Sub-Role Categories Step */}
//           {currentStep === 1 && (
//             <div className="text-center">
//               {fields.length === 0 ? (
//                 <div className="flex flex-col items-center justify-center space-y-6">
//                   <div className="rounded-full bg-gray-200 p-10">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                       strokeWidth="1.5"
//                       stroke="currentColor"
//                       className="h-16 w-16 text-gray-400"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         d="M12 4.5v15m7.5-7.5h-15"
//                       />
//                     </svg>
//                   </div>
//                   <p className="text-lg font-semibold text-gray-700">
//                     There are no Sub-Role Categories
//                   </p>
//                   <Button
//                     className="bg-maroon text-white"
//                     onClick={() =>
//                       append({
//                         subRoleCategoryName: '',
//                         arabicSubRoleCategoryName: '',
//                         maxIndividuals: 0,
//                         supervisorName: '',
//                         supervisorEmail: '',
//                         assignedZones: []
//                       })
//                     }
//                   >
//                     Add Sub-Role Category
//                   </Button>
//                 </div>
//               ) : (
//                 <div>
//                   {fields.map((field, index) => (
//                     <div
//                       key={field.id}
//                       className="grid grid-cols-1 gap-4 md:grid-cols-2"
//                     >
//                       {/* English Sub-Role Category Name */}
//                       <FormField
//                         control={control}
//                         name={`subRoleCategories.${index}.subRoleCategoryName`}
//                         render={({ field }) => (
//                           <FormItem>
//                             <FormControl>
//                               <Input
//                                 required
//                                 className="mt-1"
//                                 label="English Sub-Role Category Name"
//                                 placeholder="Novalabs"
//                                 {...field}
//                               />
//                             </FormControl>
//                             <FormMessage>
//                               {
//                                 errors.subRoleCategories?.[index]
//                                   ?.subRoleCategoryName?.message
//                               }
//                             </FormMessage>
//                           </FormItem>
//                         )}
//                       />
//                       {/* Arabic Sub-Role Category Name */}
//                       <FormField
//                         control={control}
//                         name={`subRoleCategories.${index}.arabicSubRoleCategoryName`}
//                         render={({ field }) => (
//                           <FormItem>
//                             <FormControl>
//                               <Input
//                                 required
//                                 className="mt-1"
//                                 label="Arabic Sub-Role Category Name"
//                                 placeholder="دعم تكنولوجيا المعلومات"
//                                 {...field}
//                               />
//                             </FormControl>
//                             <FormMessage>
//                               {
//                                 errors.subRoleCategories?.[index]
//                                   ?.arabicSubRoleCategoryName?.message
//                               }
//                             </FormMessage>
//                           </FormItem>
//                         )}
//                       />
//                       {/* Maximum Number of Individuals */}
//                       <FormField
//                         control={control}
//                         name={`subRoleCategories.${index}.maxIndividuals`}
//                         render={({ field }) => (
//                           <FormItem>
//                             <FormControl>
//                               <Input
//                                 required
//                                 type="number"
//                                 className="mt-1"
//                                 label="Maximum Number of Individuals with this Sub-Role"
//                                 placeholder="10"
//                                 {...field}
//                               />
//                             </FormControl>
//                             <FormMessage>
//                               {
//                                 errors.subRoleCategories?.[index]
//                                   ?.maxIndividuals?.message
//                               }
//                             </FormMessage>
//                           </FormItem>
//                         )}
//                       />

//                       {/* Assigned Zones */}
//                       <FormField
//                         control={control}
//                         name={`subRoleCategories.${index}.assignedZones`}
//                         render={({ field }) => (
//                           <FormItem className="flex flex-col items-start rounded-lg bg-white px-3 pb-3 pt-1">
//                             <FormLabel className="text-left font-normal text-gray-500">
//                               Assigned Access Zones
//                             </FormLabel>
//                             <FormControl>
//                               <div className="flex flex-wrap gap-2">
//                                 {accessZones?.accessZones?.map((zone) => (
//                                   <button
//                                     key={zone.zone_id} // Use zone's unique identifier
//                                     className={cn(
//                                       'rounded border px-3 py-1 text-xs text-black',
//                                       field.value?.includes(
//                                         String(zone.zone_id)
//                                       ) // Check if zone_id is selected
//                                         ? 'bg-gray-300' // Highlight selected zone
//                                         : 'bg-white'
//                                     )}
//                                     onClick={() => {
//                                       const zoneId = String(zone.zone_id); // Get the zone_id
//                                       if (field.value?.includes(zoneId)) {
//                                         // If zone_id is selected, remove it from the selection
//                                         field.onChange(
//                                           field.value.filter(
//                                             (id) => id !== zoneId
//                                           )
//                                         );
//                                       } else {
//                                         // If zone_id is not selected, add it to the selection
//                                         field.onChange([
//                                           ...(field.value || []),
//                                           zoneId
//                                         ]);
//                                       }
//                                     }}
//                                     type="button"
//                                   >
//                                     {zone.name} {/* Display the zone name */}
//                                   </button>
//                                 ))}
//                               </div>
//                             </FormControl>
//                             <FormMessage>
//                               {
//                                 errors.subRoleCategories?.[index]?.assignedZones
//                                   ?.message
//                               }
//                             </FormMessage>
//                           </FormItem>
//                         )}
//                       />

//                       {/* Supervisor Name */}
//                       <FormField
//                         control={control}
//                         name={`subRoleCategories.${index}.supervisorName`}
//                         render={({ field }) => (
//                           <FormItem>
//                             <FormControl>
//                               <Input
//                                 required
//                                 className="mt-1"
//                                 label="Name of Supervisor"
//                                 placeholder="Jason Stephen"
//                                 {...field}
//                               />
//                             </FormControl>
//                             <FormMessage>
//                               {
//                                 errors.subRoleCategories?.[index]
//                                   ?.supervisorName?.message
//                               }
//                             </FormMessage>
//                           </FormItem>
//                         )}
//                       />
//                       {/* Supervisor Email */}
//                       <FormField
//                         control={control}
//                         name={`subRoleCategories.${index}.supervisorEmail`}
//                         render={({ field }) => (
//                           <FormItem>
//                             <FormControl>
//                               <Input
//                                 required
//                                 type="email"
//                                 className="mt-1"
//                                 label="Email Address of Supervisor"
//                                 placeholder="jstephen@novalabs-qa.com"
//                                 {...field}
//                               />
//                             </FormControl>
//                             <FormMessage>
//                               {
//                                 errors.subRoleCategories?.[index]
//                                   ?.supervisorEmail?.message
//                               }
//                             </FormMessage>
//                           </FormItem>
//                         )}
//                       />
//                     </div>
//                   ))}
//                   {/* Add and Remove Buttons */}
//                   <div className="mt-4 flex justify-center space-x-3">
//                     <Button
//                       className="bg-maroon text-white"
//                       onClick={() =>
//                         append({
//                           subRoleCategoryName: '',
//                           arabicSubRoleCategoryName: '',
//                           maxIndividuals: 0,
//                           supervisorName: '',
//                           supervisorEmail: '',
//                           assignedZones: []
//                         })
//                       }
//                     >
//                       Add
//                     </Button>
//                     <Button
//                       className="bg-maroon text-white"
//                       onClick={() => remove(fields.length - 1)}
//                       disabled={fields.length === 0}
//                     >
//                       Remove
//                     </Button>
//                   </div>
//                 </div>
//               )}
//             </div>
//           )}
//           {/* Generated Form Structure Step */}
//           {currentStep === 2 && (
//             <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//               {/* Left side: Input fields using table */}
//               <div className="rounded-lg border bg-white p-4 text-xs text-black">
//                 <table className="min-w-full table-auto border-collapse text-left">
//                   <thead>
//                     <tr>
//                       <th className="px-2 py-2 text-sm text-gray-600">ORDER</th>
//                       <th className="px-2 py-2 text-sm text-gray-600">
//                         INPUT FIELD
//                       </th>
//                       <th className="px-2 py-2 text-sm text-gray-600">
//                         INPUT TYPE
//                       </th>

//                       <th className="px-2 py-2 text-sm text-gray-600"></th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {/* {FormFields?.data.map((field, index) => (
//                       <tr key={field.field_id} className="border-t">
//                         <td className="px-2 py-2">
//                           <p>{field.field_name}</p>
//                           {index < 2 && (
//                             <span className="text-xs text-gray-400">
//                               As per Passport/ID
//                             </span>
//                           )}
//                         </td>
//                         <td className="px-2 py-2">{field.input_type}</td>
//                         <td className="px-2 py-2">{field.font_weight}</td>
//                         <td className="flex items-center px-2 py-2">
//                           <button
//                             onClick={() => handleToggleField(field.field_id)}
//                             className={`mr-2 rounded-full p-1 text-white ${
//                               selectedFields.includes(field.field_id)
//                                 ? 'bg-red-600'
//                                 : 'bg-green-600'
//                             }`}
//                           >
//                             {selectedFields.includes(field.field_id) ? (
//                               <MinusIcon size={16} />
//                             ) : (
//                               <PlusIcon size={16} />
//                             )}
//                           </button>
//                         </td>
//                       </tr>
//                     ))} */}
//                     {StaticFormFields.map((field, index) => (
//                       <tr key={field.field_id} className="border-t">
//                         <td className="px-2 py-2">{field.field_id}</td>
//                         <td className="px-2 py-2">
//                           <p>{field.field_name}</p>
//                           {field.field_id < 3 && (
//                             <span className="text-xs text-gray-400">
//                               As per Passport/ID
//                             </span>
//                           )}
//                         </td>
//                         <td className="px-2 py-2">{field.font_weight}</td>
//                         <td className="flex items-center px-2 py-2">
//                           <button
//                             onClick={() => handleToggleField(field.field_id)}
//                             className={`mr-2 rounded-full p-1 text-white ${
//                               selectedFields.includes(field.field_id)
//                                 ? 'bg-red-600'
//                                 : 'bg-green-600'
//                             }`}
//                           >
//                             {selectedFields.includes(field.field_id) ? (
//                               <MinusIcon size={16} />
//                             ) : (
//                               <PlusIcon size={16} />
//                             )}
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               {/* Right side: Form Preview */}
//               <div className="rounded-lg border bg-white p-6 shadow-sm">
//                 <h3 className="mb-4 text-center font-semibold text-gray-600">
//                   FORM PREVIEW
//                 </h3>

//                 <div className="grid grid-cols-2 gap-4">
//                   {FormFields?.data.map(
//                     (field) =>
//                       selectedFields.includes(field.field_id) && (
//                         <div key={field.field_id}>
//                           <Input
//                             label={field.field_name}
//                             value={formData[field.field_name] || ''}
//                             onChange={(e) =>
//                               handleInputChange(
//                                 field.field_name,
//                                 e.target.value
//                               )
//                             }
//                             className="!h-14 !w-full !rounded-lg !border !border-gray-300 !bg-white"
//                           />
//                           {field.field_id < 3 && (
//                             <p className="text-xs text-gray-400">
//                               As per Passport/ID
//                             </p>
//                           )}
//                         </div>
//                       )
//                   )}
//                 </div>

//                 {/* Other static form fields */}
//                 {/* <div className="mt-4">
//                   <Input
//                     label="Email Address"
//                     value={formData.email || ''}
//                     onChange={(e) => handleInputChange('email', e.target.value)}
//                   />
//                 </div> */}

//                 {/* <div className="mt-4">
//                   <div>
//                     <PhoneInput
//                       country={'qa'}
//                       value={formData.phoneNumber || ''}
//                       placeholder="Phone Number"
//                       onChange={(value: string) =>
//                         handleInputChange('phoneNumber', value)
//                       }
//                       inputClass="!h-14 !w-full !rounded-lg !border !border-gray-300 !bg-white !pr-4 !pb-0 !pt-3 !text-base !text-gray-800 !shadow-sm !transition-colors !focus:border-indigo-500 !focus:ring-1 !focus:ring-indigo-500 !focus-visible:outline-none !placeholder-gray-400"
//                       buttonClass="!bg-white !border !border-gray-300 !h-14 !pt-3"
//                       containerClass="phone-input-container"
//                       dropdownStyle={{
//                         backgroundColor: 'white',
//                         color: 'black'
//                       }}
//                     />
//                   </div>
//                 </div> */}

//                 {/* <div className="mt-4">
//                   <Input
//                     label="Sub-Role Category"
//                     value={formData.subRole || ''}
//                     onChange={(e) =>
//                       handleInputChange('subRole', e.target.value)
//                     }
//                   />
//                 </div> */}

//                 {/* <div className="mt-4">
//                   <label className="block text-sm font-semibold text-gray-700">
//                     Upload Photo
//                   </label>
//                   <div className="flex items-center justify-center rounded-lg border-2 border-dashed p-4">
//                     <div className="text-center">
//                       {!croppedImage ? (
//                         <>
//                           <p className="text-gray-400">
//                             Drag your .jpg or .png file here
//                           </p>
//                           <p className="text-red-500">
//                             or{' '}
//                             <a
//                               className="underline hover:cursor-pointer"
//                               onClick={(e) => {
//                                 e.preventDefault();
//                                 document.getElementById('fileInput')?.click();
//                               }}
//                             >
//                               click to upload
//                             </a>
//                             <input
//                               type="file"
//                               id="fileInput"
//                               accept="image/*"
//                               onChange={handleFileChange}
//                               className="sr-only"
//                             />
//                           </p>
//                         </>
//                       ) : (
//                         <Image
//                           src={croppedImage}
//                           alt="Cropped"
//                           width={160}
//                           height={160}
//                           className="h-40 w-40 rounded-lg object-cover"
//                         />
//                       )}
//                     </div>
//                   </div>
//                   {!croppedImage && (
//                     <p className="mt-2 text-gray-500">No file added</p>
//                   )}
//                 </div> */}
//               </div>
//             </div>
//           )}
//           {/* Action Buttons */}
//           <div className="mt-8 flex justify-between">
//             <Button
//               className="bg-gray-300 text-black"
//               onClick={prevStep}
//               disabled={currentStep === 0}
//             >
//               {currentStep === 0 ? 'Discard' : 'Back'}
//             </Button>
//             {currentStep < steps.length - 1 && (
//               <Button
//                 className="bg-maroon text-white"
//                 onClick={nextStep}
//                 disabled={isPending || isCreatingSubRole}
//               >
//                 Next
//                 {/* {currentStep === 1 ? 'Skip' : 'Next'} */}
//               </Button>
//             )}
//             {currentStep === steps.length - 1 && (
//               <Button className="bg-maroon text-white" onClick={handleCreate}>
//                 Create
//               </Button>
//             )}
//           </div>
//         </form>
//       </Form>
//       {/* Cropper Dialog */}
//       <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
//         <DialogContent className="bg-white text-black">
//           <DialogHeader>
//             <DialogTitle>Crop Photo</DialogTitle>
//           </DialogHeader>

//           <div className="relative h-72 w-full">
//             {file && (
//               <Cropper
//                 image={URL.createObjectURL(file)}
//                 crop={crop}
//                 zoom={zoom}
//                 rotation={rotation}
//                 aspect={1}
//                 onCropChange={setCrop}
//                 onZoomChange={setZoom}
//                 onRotationChange={setRotation}
//               />
//             )}
//           </div>

//           <div className="mt-4 flex items-center justify-between">
//             <div className="w-full">
//               <label className="block text-sm font-semibold">Zoom</label>
//               <Slider
//                 value={[zoom]}
//                 min={1}
//                 max={3}
//                 step={0.1}
//                 onValueChange={(value) => setZoom(value[0])}
//                 className="mt-2 bg-maroon"
//               />
//             </div>
//             <div className="ml-4 w-full">
//               <label className="block text-sm font-semibold">Rotation</label>
//               <Slider
//                 value={[rotation]}
//                 min={0}
//                 max={360}
//                 step={1}
//                 onValueChange={(value) => setRotation(value[0])}
//                 className="mt-2"
//               />
//             </div>
//           </div>

//           <DialogFooter>
//             <Button onClick={handleModalClose} variant="ghost">
//               Cancel
//             </Button>
//             <Button
//               onClick={createCroppedImage}
//               className="bg-maroon text-white"
//             >
//               Save
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// };

'use client';
import { CustomUser } from '@/auth.config';
import { SortableRow } from '@/components/sortable-row';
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
import { useGetFormFields } from '@/react-query/hooks/formFields/useGetFormFields';
import { useCreateRoleCategory } from '@/react-query/hooks/roleCategories/useCreateRoleCategory';
import { useCreateSubRoleCategory } from '@/react-query/hooks/roleCategories/useCreateSubRoleCategory';
import {
  closestCenter,
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy
} from '@dnd-kit/sortable';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Cropper from 'react-easy-crop';
import { useFieldArray, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import 'react-phone-input-2/lib/style.css';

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

export const StaticFormFields = [
  {
    field_id: 1,
    field_name: 'First Name',
    input_type: 'text',
    font_weight: 'bold'
  },
  {
    field_id: 2,
    field_name: 'Last Name',
    input_type: 'text',
    font_weight: 'bold'
  },
  {
    field_id: 3,
    field_name: 'Email',
    input_type: 'email',
    font_weight: 'normal'
  },
  {
    field_id: 4,
    field_name: 'Phone Number',
    input_type: 'tel',
    font_weight: 'normal'
  }
];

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
  const [croppedImage, setCroppedImage] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [roleCategoryId, setRoleCategoryId] = useState<number | null>(null);
  const [selectedFields, setSelectedFields] = useState<number[]>([]);

  // New state for form fields order
  const [formFields, setFormFields] = useState(StaticFormFields);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const loggedInUserEmail = user?.email;

  const { data: adminsData } = useGetAdminUsers({ token });
  const admins = adminsData?.adminUsers;

  const filteredAdmins = admins?.filter(
    (admin) => admin.email !== loggedInUserEmail
  );

  const { data: accessZones } = useGetAccessZones({
    tournamentId: String(tournamentId),
    token
  });

  const { data: FormFields } = useGetFormFields();

  const {
    mutateAsync: createRoleCategory,
    isPending,
    isSuccess,
    isError,
    error
  } = useCreateRoleCategory();

  const {
    mutateAsync: createSubRole,
    isPending: isCreatingSubRole,
    isError: subRoleCategoryFail,
    isSuccess: subRoleCategorySuccess,
    error: subRoleCategoryError
  } = useCreateSubRoleCategory();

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
      toast.error('Failed to create sub role categories.');
    }
  }, [subRoleCategoryFail, subRoleCategorySuccess]);

  const steps = [
    'General Information',
    'Sub-Role Categories',
    'Generated Form Structure'
  ];

  const handleCreate = () => {
    router.push('/dashboard/role-categories');
    toast.success(
      'The role category and sub-role category was successfully created with a generated form.'
    );
  };

  const nextStep = async () => {
    if (currentStep === 0) {
      // Handle creating role category on the first step
      const { englishRoleName, arabicRoleName, assignedAdmins } =
        form.getValues();

      // Call createRoleCategory and wait for it to complete
      try {
        // Use await to wait for the promise to resolve
        // const response = await createRoleCategory({
        //   token,
        //   tournamentId: String(tournamentId),
        //   engName: englishRoleName,
        //   arbName: arabicRoleName,
        //   adminIds: assignedAdmins
        // });

        // // If the API call is successful, store the roleCategoryId
        // setRoleCategoryId(response.data.roleCategoryId); // Store the ID

        // Go to the next step
        setCurrentStep(currentStep + 1);
      } catch (err) {
        console.error('Error creating role category:', err);
        toast.error('Error creating role category');
      }
    } else if (currentStep === 1) {
      const { subRoleCategories } = form.getValues(); // Get all subRoleCategories from form

      // Map through each subRoleCategory and adjust accordingly
      const subRoleData = subRoleCategories.map((subRole) => {
        // Split the supervisorName into first and last name
        const [firstName, lastName = ''] = subRole.supervisorName.split(' '); // Default lastName to an empty string if not provided

        return {
          engName: subRole.subRoleCategoryName,
          arbName: subRole.arabicSubRoleCategoryName,
          maxUsers: Number(subRole.maxIndividuals), // Ensure maxUsers is a number
          supervisor: {
            firstName, // Use the split firstName
            lastName, // Use the split lastName
            email: subRole.supervisorEmail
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
            supervisor: subRole.supervisor, // Split supervisor's name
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
      // Just move to the next step for other steps
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setIsModalOpen(true); // Open the cropping modal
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
      const allFieldIds = FormFields.data.map((field) => field.field_id);
      setSelectedFields(allFieldIds);
    }
  }, [FormFields]);

  const handleToggleField = (fieldId: number) => {
    setSelectedFields((prev) =>
      prev.includes(fieldId)
        ? prev.filter((id) => id !== fieldId)
        : [...prev, fieldId]
    );
  };

  // Setup sensors for DnD Kit
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = formFields.findIndex(
        (field) => field.field_id.toString() === active.id
      );
      const newIndex = formFields.findIndex(
        (field) => field.field_id.toString() === over?.id
      );

      setFormFields((items) => arrayMove(items, oldIndex, newIndex));
    }
  };

  return (
    <div className="mx-auto">
      {/* Stepper */}
      <div className="mb-8 flex items-center justify-between">
        <p className="mr-3 text-sm text-black">Create New Role Category</p>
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
        <form
          onSubmit={form.handleSubmit((data) => {
            console.log(data);
          })}
          className="space-y-8"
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
                        required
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
                <div className="flex flex-col items-center justify-center space-y-6">
                  <div className="rounded-full bg-gray-200 p-10">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="h-16 w-16 text-gray-400"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 4.5v15m7.5-7.5h-15"
                      />
                    </svg>
                  </div>
                  <p className="text-lg font-semibold text-gray-700">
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
                                {accessZones?.accessZones?.map((zone) => (
                                  <button
                                    key={zone.zone_id} // Use zone's unique identifier
                                    className={cn(
                                      'rounded border px-3 py-1 text-xs text-black',
                                      field.value?.includes(
                                        String(zone.zone_id)
                                      ) // Check if zone_id is selected
                                        ? 'bg-gray-300' // Highlight selected zone
                                        : 'bg-white'
                                    )}
                                    onClick={() => {
                                      const zoneId = String(zone.zone_id); // Get the zone_id
                                      if (field.value?.includes(zoneId)) {
                                        // If zone_id is selected, remove it from the selection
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
                                ))}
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
                  <div className="mt-4 flex justify-center space-x-3">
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
                      Add
                    </Button>
                    <Button
                      className="bg-maroon text-white"
                      onClick={() => remove(fields.length - 1)}
                      disabled={fields.length === 0}
                    >
                      Remove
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
                    items={formFields.map((field) => field.field_id.toString())}
                    strategy={verticalListSortingStrategy}
                  >
                    <table className="min-w-full table-auto border-collapse text-left">
                      <thead>
                        <tr>
                          <th className="px-2 py-2 text-sm text-gray-600">
                            ORDER
                          </th>
                          <th className="px-2 py-2 text-sm text-gray-600">
                            INPUT FIELD
                          </th>
                          <th className="px-2 py-2 text-sm text-gray-600">
                            INPUT TYPE
                          </th>

                          <th className="px-2 py-2 text-sm text-gray-600"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {formFields.map((field) => (
                          <SortableRow
                            key={field.field_id}
                            id={field.field_id.toString()}
                            field={field}
                            isSelected={selectedFields.includes(field.field_id)}
                            onToggle={handleToggleField}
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
                  {formFields.map(
                    (field) =>
                      selectedFields.includes(field.field_id) && (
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

                {/* ... existing code ... */}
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
                className="bg-maroon text-white"
                onClick={nextStep}
                disabled={isPending || isCreatingSubRole}
              >
                Next
                {/* {currentStep === 1 ? 'Skip' : 'Next'} */}
              </Button>
            )}
            {currentStep === steps.length - 1 && (
              <Button className="bg-maroon text-white" onClick={handleCreate}>
                Create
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
