'use client';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

interface RoleCategoryFormValues {
  englishRoleName: string;
  arabicRoleName: string;
  assignedAdmins: string[];
  subRoleCategoryName: string;
  arabicSubRoleCategoryName: string;
  maxIndividuals: number;
  supervisorName: string;
  supervisorEmail: string;
  assignedZones: string[];
}

export const CreateRoleCategory: React.FC = () => {
  const form = useForm<RoleCategoryFormValues>({
    defaultValues: {
      englishRoleName: '',
      arabicRoleName: '',
      assignedAdmins: [],
      subRoleCategoryName: '',
      arabicSubRoleCategoryName: '',
      maxIndividuals: 0,
      supervisorName: '',
      supervisorEmail: '',
      assignedZones: []
    },
    mode: 'onChange'
  });

  const {
    control,
    formState: { errors }
  } = form;

  const [currentStep, setCurrentStep] = useState(0);
  const [showSubRoleForm, setShowSubRoleForm] = useState(false);
  const steps = [
    'General Information',
    'Sub-Role Categories',
    'Generated Form Structure'
  ];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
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
                control={form.control}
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
                control={form.control}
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
                control={form.control}
                name="assignedAdmins"
                render={({ field }) => (
                  <FormItem className="rounded-lg bg-white p-3">
                    <FormLabel className="font-normal text-gray-500">
                      Assigned Admins
                    </FormLabel>
                    <FormControl>
                      <div className="flex flex-wrap gap-2">
                        {[
                          'Jane Doe',
                          'Alex Smith',
                          'Catie Jones',
                          'Samantha White'
                        ].map((admin) => (
                          <button
                            key={admin}
                            className={cn(
                              'rounded border bg-gray-300 px-3 py-1 text-xs text-black',
                              field.value.includes(admin)
                                ? 'bg-gray-300'
                                : 'bg-white'
                            )}
                            onClick={() =>
                              field.value.includes(admin)
                                ? field.onChange(
                                    field.value.filter((name) => name !== admin)
                                  )
                                : field.onChange([...field.value, admin])
                            }
                            type="button"
                          >
                            {admin}
                          </button>
                        ))}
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
              {!showSubRoleForm && (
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
                    onClick={() => setShowSubRoleForm(true)}
                  >
                    Add Sub-Role Category
                  </Button>
                </div>
              )}

              {showSubRoleForm && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {/* English Sub-Role Category Name */}
                  <FormField
                    control={form.control}
                    name="subRoleCategoryName"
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
                          {errors.subRoleCategoryName?.message}
                        </FormMessage>
                      </FormItem>
                    )}
                  />

                  {/* Arabic Sub-Role Category Name */}
                  <FormField
                    control={form.control}
                    name="arabicSubRoleCategoryName"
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
                          {errors.arabicSubRoleCategoryName?.message}
                        </FormMessage>
                      </FormItem>
                    )}
                  />

                  {/* Maximum Number of Individuals */}
                  <FormField
                    control={form.control}
                    name="maxIndividuals"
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
                          {errors.maxIndividuals?.message}
                        </FormMessage>
                      </FormItem>
                    )}
                  />

                  {/* Name of Supervisor */}
                  <FormField
                    control={form.control}
                    name="supervisorName"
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
                          {errors.supervisorName?.message}
                        </FormMessage>
                      </FormItem>
                    )}
                  />

                  {/* Assigned Access Zones */}
                  <FormField
                    control={form.control}
                    name="assignedZones"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <div className="flex flex-wrap gap-2">
                            {['Server Room', 'IT Room', 'Control Room'].map(
                              (zone) => (
                                <button
                                  key={zone}
                                  className={cn(
                                    'rounded border px-3 py-1 text-xs text-black',
                                    field.value.includes(zone)
                                      ? 'bg-green-300'
                                      : 'bg-white'
                                  )}
                                  onClick={() =>
                                    field.value.includes(zone)
                                      ? field.onChange(
                                          field.value.filter(
                                            (name) => name !== zone
                                          )
                                        )
                                      : field.onChange([...field.value, zone])
                                  }
                                  type="button"
                                >
                                  {zone}
                                </button>
                              )
                            )}
                          </div>
                        </FormControl>
                        <FormMessage>
                          {errors.assignedZones?.message}
                        </FormMessage>
                      </FormItem>
                    )}
                  />

                  {/* Email Address of Supervisor */}
                  <FormField
                    control={form.control}
                    name="supervisorEmail"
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
                          {errors.supervisorEmail?.message}
                        </FormMessage>
                      </FormItem>
                    )}
                  />
                </div>
              )}
            </div>
          )}

          {/* Generated Form Structure Step */}
          {currentStep === 2 && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-4">
                <div>
                  <FormLabel>First Name</FormLabel>
                  <Input placeholder="First Name" required />
                </div>
                <div>
                  <FormLabel>Last Name</FormLabel>
                  <Input placeholder="Last Name" required />
                </div>
                <div>
                  <FormLabel>Email Address</FormLabel>
                  <Input
                    type="email"
                    placeholder="example@example.com"
                    required
                  />
                </div>
                <div>
                  <FormLabel>Phone Number</FormLabel>
                  <Input type="number" placeholder="1234 5678" required />
                </div>
                <div>
                  <FormLabel>Designation</FormLabel>
                  <Input placeholder="Designation" />
                </div>
                <div>
                  <FormLabel>Sub Role</FormLabel>
                  <Input placeholder="Sub Role" />
                </div>
                <div>
                  <FormLabel>QID/Passport No.</FormLabel>
                  <Input placeholder="QID/Passport No." />
                </div>
                <div>
                  <FormLabel>Affiliation</FormLabel>
                  <Input placeholder="Affiliation" />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <FormLabel>Form Preview</FormLabel>
                  <div className="rounded-lg border border-gray-300 p-4">
                    <p>First Name: Example</p>
                    <p>Last Name: Example</p>
                    <p>Email: example@example.com</p>
                    <p>Phone: 1234 5678</p>
                    <p>Sub Role: Example</p>
                    <p>No file added</p>
                  </div>
                </div>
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
            <Button className="bg-maroon text-white" onClick={nextStep}>
              {currentStep === 1 ? 'Skip' : 'Next'}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};
