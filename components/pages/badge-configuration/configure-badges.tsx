/* eslint-disable max-lines */
'use client';
import { BanIcon, Edit, Trash } from 'lucide-react';
import { useSession } from 'next-auth/react';
import React, { useEffect, useRef, useState } from 'react';
import { toast } from 'react-hot-toast';
import Image from 'next/image';
import { CustomUser } from '@/auth.config';
import DisableBadgeModal from '@/components/modal/disable-badge-modal';
import DiscardChangesModal from '@/components/modal/discard-changes-modal';
import EnableBadgeModal from '@/components/modal/enable-badge-modal';
import SaveChangesModal from '@/components/modal/save-changes-modal';
import VerifyIdentityModal from '@/components/modal/verify-identity-modal';
import { Button } from '@/components/ui/button';
import { useTournament } from '@/context/TournamentContext';
import { BadgeTemplate } from '@/interface/badges/getBadgeTemplates';
import { useCreateBadgeTemplate } from '@/react-query/hooks/badges/useCreateBadgeTemplate';
import { useDeleteBadgeTemplate } from '@/react-query/hooks/badges/useDeleteBadgeTemplate';
import { useSetBadgeTemplateInactive } from '@/react-query/hooks/badges/useDisableBadgeTemplate';
import { useSetBadgeTemplateActive } from '@/react-query/hooks/badges/useEnableBadgeTemplate';
import { useGetAllBadgeTemplates } from '@/react-query/hooks/badges/useGetBadgeTemplates';
import { useUpdateBadgeTemplate } from '@/react-query/hooks/badges/useUpdateBadgeTemplate';
import enableDisable from '@/public/enable-Disable.svg';
import ThreeDotsButton from '@/components/ui/three-dots-button';
import ButtonLoader from '@/components/loaders/ButtonLoader';
import BadgePreviewStatic from './badge-preview-static';
import { badgeDimensions, BadgeSize } from './badge-preview';

interface BadgeConfigurationPreviewProps {
  isCreated: boolean;
  setIsCreated: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function BadgeConfigurationPreview({
  isCreated,
  setIsCreated
}: BadgeConfigurationPreviewProps) {
  const [badgeFiles, setBadgeFiles] = useState<Record<BadgeSize, File | null>>({
    A4: null,
    A5: null,
    A6: null,
    A7: null
  });
  const [tempBadgeFiles, setTempBadgeFiles] = useState<
    Record<BadgeSize, File | null>
  >({
    A4: null,
    A5: null,
    A6: null,
    A7: null
  });

  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [tempPreviewImage, setTempPreviewImage] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<BadgeSize | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [isEnableModalOpen, setIsEnableModalOpen] = useState(false);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isDiscardModalOpen, setIsDiscardModalOpen] = useState(false);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] =
    useState<BadgeTemplate | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const { tournamentId } = useTournament();

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const toggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
  };

  const { mutateAsync: createBadgeTemplate, isPending } =
    useCreateBadgeTemplate();

  const { data: templates } = useGetAllBadgeTemplates(tournamentId, token);

  useEffect(() => {
    if (templates && templates?.templates.length > 0) {
      const activeTemplate = templates?.templates.find(
        (template) => template.fields.status === 'active'
      );
      setIsActive(!!activeTemplate); // Set true if there's an active template, otherwise false
    }
  }, [templates]);

  const {
    mutateAsync: disableBadgeTemplate,
    isError: disableError,
    isSuccess: disableSuccess
  } = useSetBadgeTemplateInactive();

  const {
    mutateAsync: enableBadgeTemplate,
    isError: enableError,
    isSuccess: enableSuccess
  } = useSetBadgeTemplateActive();

  const {
    mutateAsync: deleteBadgeTemplate,
    isError: deleteError,
    isSuccess: deleteSuccess
  } = useDeleteBadgeTemplate();

  const {
    mutateAsync: updateBadgeTemplate,
    isError: updateError,
    isSuccess: updateSuccess,
    isPending: updating
  } = useUpdateBadgeTemplate();

  useEffect(() => {
    if (disableSuccess) {
      toast.success('Badge template disabled successfully.');
    }

    if (disableError) {
      toast.error('Failed to disable badge template.');
    }
  }, [disableSuccess, disableError]);

  useEffect(() => {
    if (enableSuccess) {
      toast.success('Badge template enabled successfully.');
    }

    if (enableError) {
      toast.error('Failed to enable badge template.');
    }
  }, [enableSuccess, enableError]);

  useEffect(() => {
    if (deleteSuccess) {
      toast.success('Badge template deleted successfully.');
    }

    if (deleteError) {
      toast.error('Failed to delete badge template.');
    }
  }, [deleteSuccess, deleteError]);

  useEffect(() => {
    if (updateSuccess) {
      toast.success('Badge template updated successfully.');
    }

    if (updateError) {
      toast.error('Failed to update badge template.');
    }
  }, [updateSuccess, updateError]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // const handleFileChange = (
  //   e: React.ChangeEvent<HTMLInputElement>,
  //   size: BadgeSize
  // ) => {
  //   const file = e.target.files?.[0];
  //   if (file) {
  //     setBadgeFiles((prev) => ({ ...prev, [size]: file }));
  //     setSelectedSize(size);
  //     const imageUrl = URL.createObjectURL(file);
  //     setPreviewImage(imageUrl);
  //   }
  // };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    size: BadgeSize,
    template?: BadgeTemplate
  ) => {
    const file = e.target.files?.[0];

    if (file) {
      // New file uploaded: show preview of new file
      if (!tempPreviewImage) {
        setTempBadgeFiles({ ...badgeFiles });
      }
      setBadgeFiles((prev) => ({ ...prev, [size]: file }));
      setSelectedSize(size);

      const imageUrl = URL.createObjectURL(file);
      setPreviewImage(imageUrl);
    } else if (template) {
      // No new file uploaded: show existing image from database
      const previewUrl = template.fields.logo;
      setPreviewImage(previewUrl);
      setSelectedSize(size);
    }
  };

  // const handleFileChange = (
  //   e: React.ChangeEvent<HTMLInputElement>,
  //   size: BadgeSize,
  //   template?: BadgeTemplate
  // ) => {
  //   const file = e.target.files?.[0];
  //   if (file) {
  //     if (template) {
  //       const previewUrl = template.fields.logo;
  //       setPreviewImage(previewUrl);
  //       setSelectedSize(size);
  //     } else {
  //       setBadgeFiles((prev) => ({ ...prev, [size]: file }));
  //       setSelectedSize(size);

  //       const imageUrl = URL.createObjectURL(file);
  //       setPreviewImage(imageUrl);
  //     }
  //   }
  // };

  const handlePreview = (size: BadgeSize, template?: BadgeTemplate) => {
    // Check if a new file has been uploaded for this size
    const file = badgeFiles[size];

    if (file) {
      // If a new file is available, create a preview URL from it
      const imageUrl = URL.createObjectURL(file);
      setPreviewImage(imageUrl);
      setSelectedSize(size);
    } else if (template) {
      // Otherwise, fall back to the existing image in the template
      const previewUrl = template.fields.logo;
      setPreviewImage(previewUrl);
      setSelectedSize(size);
    } else {
      console.error('No file or template available for preview.');
    }
  };

  const handlePreviewClick = (template: BadgeTemplate) => {
    setSelectedTemplate(template);
    setIsActive(template.fields.status === 'active' ? true : false);

    const logoUrl = template.fields.logo;
    const size = template.fields.size as BadgeSize;

    if (logoUrl) {
      setPreviewImage(logoUrl);
      setSelectedSize(size);
    }
  };

  const prepareFormData = (
    size: string,
    file: File,
    tournamentId: string,
    templateName: string
  ): FormData => {
    const formData = new FormData();
    formData.append('template_name', templateName);
    formData.append('fields[color]', 'orange');
    formData.append('fields[size]', size);
    formData.append('fields[logo]', file);
    formData.append('fields[tournamentId]', tournamentId);
    formData.append('fields[status]', 'active');
    return formData;
  };

  const handleCreateClick = async () => {
    let allFilesPresent = true;

    for (const [size, file] of Object.entries(badgeFiles)) {
      if (!file) {
        toast.error(`Image is required for the ${size} badge.`);
        allFilesPresent = false;
      }
    }

    if (allFilesPresent) {
      for (const [size, file] of Object.entries(badgeFiles)) {
        if (file) {
          const formData = prepareFormData(
            size,
            file,
            String(tournamentId),
            `Badge Template ${size}`
          );

          try {
            await createBadgeTemplate({ token, formData });
            toast.success(
              `New badge configuration for ${size} has been successfully created.`
            );
          } catch (error) {
            toast.error(`Failed to create badge configuration for ${size}.`);
          }
        }
      }

      setIsCreated(true);
    }
  };

  const handleDiscardClick = () => {
    setIsDiscardModalOpen(true);
  };

  //save updated information
  const handleSaveClick = () => {
    setIsSaveModalOpen(true);
  };

  // const handleConfirmSave = async () => {
  //   if (selectedTemplate) {
  //     setIsEditing(false);

  //     const templateId = String(selectedTemplate.badge_template_id);
  //     const size = selectedTemplate.fields.size as BadgeSize;
  //     const file = badgeFiles[size];

  //     if (!file) {
  //       toast.error('Please select a file to upload.');
  //       return;
  //     }

  //     // Prepare FormData with updated file and other existing fields
  //     const formData = new FormData();
  //     formData.append('template_name', selectedTemplate.template_name);
  //     formData.append('fields[size]', size);
  //     formData.append('fields[logo]', file);
  //     formData.append('fields[tournamentId]', String(tournamentId));
  //     formData.append('fields[status]', 'active');

  //     try {
  //       await updateBadgeTemplate({ token, templateId, formData });
  //       toast.success('Badge template updated successfully.');
  //     } catch (error) {
  //       toast.error('Failed to update badge template.');
  //     }

  //     setIsSaveModalOpen(false);
  //     setIsCreated(true);
  //   } else {
  //     console.error('No template selected for update.');
  //   }
  // };

  const handleConfirmSave = async () => {
    if (templates?.templates) {
      setIsEditing(false);

      // Create an array of promises for each template update
      const updatePromises = templates.templates.map(async (template) => {
        const templateId = String(template.badge_template_id);
        const size = template.fields.size as BadgeSize;
        const file = badgeFiles[size]; // Check for new file upload

        // Prepare FormData and add existing fields
        const formData = new FormData();
        formData.append('template_name', template.template_name);
        formData.append('fields[size]', size);
        formData.append('fields[tournamentId]', String(tournamentId));
        formData.append('fields[status]', 'active');

        if (file) {
          // If a new file is provided, add it as a file
          formData.append('fields[logo]', file);
        } else if (template.fields.logo) {
          // If no new file, add the existing URL directly as a form field
          formData.append('fields[logo]', template.fields.logo);
        } else {
          toast.error(`No logo provided for the ${size} template.`);
          return { success: false, templateId };
        }

        try {
          await updateBadgeTemplate({ token, templateId, formData });
          return { success: true, templateId };
        } catch (error) {
          console.error(`Failed to update template ${templateId}`, error);
          return { success: false, templateId };
        }
      });

      // Execute all update promises and handle results
      const updateResults = await Promise.all(updatePromises);

      // Filter for any failed updates
      const failedUpdates = updateResults.filter((result) => !result.success);

      if (failedUpdates.length === 0) {
        toast.success('All badge templates updated successfully.');
      } else {
        toast.error(
          `${failedUpdates.length} template(s) failed to update. Please try again.`
        );
      }

      setIsSaveModalOpen(false);
      setIsCreated(true);
    } else {
      console.error('No templates available for update.');
    }
  };

  const handleEditClick = () => {
    setIsEditing(true);
    if (previewImage) {
      setTempPreviewImage(previewImage);
    }
    setIsCreated(false);
  };

  const handleDisableClick = () => {
    setIsModalOpen(true);
  };

  const handleEnableClick = () => {
    setIsEnableModalOpen(true);
  };

  const handleDeleteClick = () => {
    setIsVerifyModalOpen(true);
  };

  const handleConfirmDeleteAll = async () => {
    if (templates) {
      setIsVerifyModalOpen(false);

      for (const template of templates.templates) {
        const templateId = String(template.badge_template_id);
        await deleteBadgeTemplate({ token, templateId });
      }
      setIsCreated(false);
      setBadgeFiles({
        A4: null,
        A5: null,
        A6: null,
        A7: null
      });
      setPreviewImage(null);
    } else {
      console.error('No templates to delete.');
    }
  };

  const handleConfirmEnableAll = async () => {
    if (templates) {
      setIsEnableModalOpen(false);

      for (const template of templates.templates) {
        const templateId = String(template.badge_template_id);
        await enableBadgeTemplate({ token, templateId });
      }
    } else {
      console.error('No templates to enable.');
    }
  };

  const handleConfirmDisableAll = async () => {
    if (templates) {
      setIsModalOpen(false);

      for (const template of templates.templates) {
        const templateId = String(template.badge_template_id);
        await disableBadgeTemplate({ token, templateId });
      }
    } else {
      console.error('No templates to disable.');
    }
  };

  const handleCreateSingleClick = async (size: BadgeSize) => {
    const file = badgeFiles[size];

    if (!file) {
      toast.error(`Image is required for the ${size} badge.`);
      return;
    }

    const formData = prepareFormData(
      size,
      file,
      String(tournamentId),
      `Badge Template ${size}`
    );

    try {
      await createBadgeTemplate({ token, formData });
      toast.success(
        `New badge configuration for ${size} has been successfully created.`
      );
    } catch (error) {
      toast.error(`Failed to create badge configuration for ${size}.`);
    }
  };

  const handleSaveSingleTemplate = async (template: BadgeTemplate) => {
    const size = template.fields.size as BadgeSize;
    const file = badgeFiles[size];

    const formData = new FormData();
    formData.append('template_name', template.template_name);
    formData.append('fields[size]', size);
    formData.append('fields[tournamentId]', String(tournamentId));
    formData.append('fields[status]', 'active');

    if (file) {
      formData.append('fields[logo]', file);
    } else if (template.fields.logo) {
      formData.append('fields[logo]', template.fields.logo);
    } else {
      toast.error(`No logo provided for the ${size} template.`);
      return;
    }

    try {
      await updateBadgeTemplate({
        token,
        templateId: String(template.badge_template_id),
        formData
      });
      toast.success(
        `Badge template for ${size} has been updated successfully.`
      );
    } catch (error) {
      console.error(
        `Failed to update template ${template.badge_template_id}`,
        error
      );
      toast.error(`Failed to update badge template for ${size}.`);
    }
  };

  useEffect(() => {
    if (templates?.templates && templates.templates.length > 0) {
      setSelectedTemplate(templates.templates[0]);

      const logoUrl = templates?.templates[0].fields.logo;
      const size = templates.templates[0].fields.size as BadgeSize;

      if (logoUrl) {
        setPreviewImage(logoUrl);
        setSelectedSize(size);
      }
    }
  }, [templates]);

  const handleDiscard = () => {
    if (tempBadgeFiles) {
      const tempObj: any = {};
      tempObj['A4'] = tempBadgeFiles.A4 ?? null;
      tempObj['A5'] = tempBadgeFiles.A5 ?? null;
      tempObj['A6'] = tempBadgeFiles.A6 ?? null;
      tempObj['A7'] = tempBadgeFiles.A7 ?? null;
      setBadgeFiles({ ...tempBadgeFiles });
    }
    setTempBadgeFiles({
      A4: null,
      A5: null,
      A6: null,
      A7: null
    });
    if (tempPreviewImage) {
      setPreviewImage(tempPreviewImage);
    }
    setTempPreviewImage(null);
    setIsEditing(false);
    setIsCreated(true);
    setIsDiscardModalOpen(false);
  };

  return (
    <div className="flex h-full w-full space-x-6 overflow-hidden">
      {/* Show editing form only if in edit mode or not created yet */}
      {!isCreated ? (
        <div className="no-scrollbar max-w-1/4 flex w-1/4 flex-col space-y-4 overflow-y-scroll">
          {isEditing
            ? // Show multiple fields in editing mode (one for each template)
              templates?.templates.map((template) => (
                <div
                  key={template.badge_template_id}
                  className="flex flex-col space-y-2 rounded-md border bg-gray-50 p-4"
                >
                  <h3 className="font-medium text-gray-400">{`Update Badge Background for ${template.fields.size} Badge`}</h3>
                  <input
                    type="file"
                    accept=".jpg, .jpeg, .png"
                    onChange={(e) =>
                      handleFileChange(
                        e,
                        template.fields.size as BadgeSize,
                        template
                      )
                    }
                    className="mb-2"
                  />

                  <div className="h-5 w-full overflow-hidden">
                    {template.fields.logo ? (
                      <p className="max-w-full truncate text-sm text-black">
                        {template.fields.logo}
                      </p>
                    ) : (
                      <p className="text-sm text-gray-500">No File Chosen</p>
                    )}
                  </div>
                  <Button
                    variant="maroon"
                    disabled={updating}
                    onClick={() => handleSaveSingleTemplate(template)}
                  >
                    Upload
                  </Button>
                  <Button
                    variant="faded"
                    className="mt-2"
                    onClick={() =>
                      handlePreview(template.fields.size as BadgeSize, template)
                    }
                    disabled={!template.fields.logo}
                  >
                    Preview
                  </Button>
                </div>
              ))
            : // Show multiple fields when not editing (creating new badges)
              Object.keys(badgeFiles).map((size) => (
                <div
                  key={size}
                  className="flex flex-col space-y-2 rounded-md border bg-gray-50 p-4"
                >
                  <h3 className="font-medium text-gray-400">{`Upload ${size} Background`}</h3>
                  <input
                    type="file"
                    accept=".jpg, .jpeg, .png"
                    onChange={(e) => handleFileChange(e, size as BadgeSize)}
                    className="mb-2"
                  />
                  <div className="h-5 w-full overflow-hidden">
                    {badgeFiles[size as BadgeSize] ? (
                      <p className="max-w-full truncate text-sm text-black">
                        {badgeFiles[size as BadgeSize]?.name}
                      </p>
                    ) : (
                      <p className="text-sm text-gray-500">No File Chosen</p>
                    )}
                  </div>
                  <Button
                    variant="maroon"
                    disabled={isPending}
                    onClick={() => handleCreateSingleClick(size as BadgeSize)}
                  >
                    Upload
                  </Button>
                  <Button
                    variant="faded"
                    className="mt-2"
                    onClick={() => handlePreview(size as BadgeSize)}
                    disabled={!badgeFiles[size as BadgeSize]}
                  >
                    Preview
                  </Button>
                </div>
              ))}

          {isEditing ? (
            <div className="mt-6 flex justify-end space-x-4">
              <Button variant="faded" onClick={handleDiscardClick}>
                Discard
              </Button>
              <Button
                variant="maroon"
                onClick={handleSaveClick}
                // disabled={!selectedTemplate?.fields.logo}
              >
                Save
              </Button>
            </div>
          ) : (
            <div className="mt-6 flex justify-end space-x-4">
              <Button
                variant="maroon"
                onClick={handleCreateClick}
                // disabled={!Object.values(badgeFiles).some((file) => file)}
              >
                {isPending ? <ButtonLoader /> : 'Create'}
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="no-scrollbar max-w-1/4 flex w-1/4 flex-col space-y-4 overflow-y-scroll rounded-md border bg-gray-50 p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-md font-normal text-black">
              Badge Information
            </h3>
            <div className="relative">
              <ThreeDotsButton onClick={() => toggleDropdown()} />
              {dropdownOpen && (
                <div className="absolute right-0 z-10 mt-2 w-32 rounded-lg border border-gray-300 bg-white shadow-md">
                  <ul className="flex flex-col">
                    {isActive ? (
                      <>
                        <li className="hover:bg-gray-100">
                          <button
                            onClick={() => {
                              handleEditClick();
                              toggleDropdown();
                            }}
                            className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                          >
                            <Edit className="h-4 w-4" />
                            <span>Edit</span>
                          </button>
                        </li>
                        <li className="hover:bg-gray-100">
                          <button
                            onClick={() => {
                              handleDisableClick();
                              toggleDropdown();
                            }}
                            className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                          >
                            <BanIcon className="h-4 w-4" />
                            <span>Disable</span>
                          </button>
                        </li>
                      </>
                    ) : (
                      <>
                        <li className="hover:bg-gray-100">
                          <button
                            onClick={() => {
                              handleEnableClick();
                              toggleDropdown();
                            }}
                            className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                          >
                            {/* <CheckCircle className="h-4 w-4" /> */}
                            <Image
                              src={enableDisable}
                              alt=""
                              className="h-4 w-4"
                            />

                            <span>Enable</span>
                          </button>
                        </li>
                        <li className="rounded-2xl hover:bg-gray-100">
                          <button
                            onClick={() => {
                              handleDeleteClick();
                              toggleDropdown();
                            }}
                            className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                          >
                            <Trash className="h-4 w-4" />
                            <span>Delete</span>
                          </button>
                        </li>
                      </>
                    )}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between">
            <p className="text-gray-600">Badge Status</p>
            <span
              className={`rounded-full px-3 py-1 text-sm ${
                isActive
                  ? 'bg-green-200 text-green-700'
                  : 'bg-gray-300 text-[#6C757D]'
              }`}
            >
              {isActive ? 'Active' : 'Inactive'}
            </span>
          </div>

          {templates?.templates.map((template) => (
            <div
              key={template.badge_template_id}
              className={`relative cursor-pointer rounded-md bg-white p-3 shadow-sm ${
                selectedTemplate?.badge_template_id ===
                template.badge_template_id
                  ? 'border border-blue-500'
                  : ''
              }`}
              onClick={() => handlePreviewClick(template)}
            >
              <h4 className="font-medium text-gray-500">{`${template.fields.size} Sized Badge`}</h4>
              <p className="text-sm text-black">
                File Name:{' '}
                {`${template.template_name} Image` || 'No File Uploaded'}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className="max-w-3/4 flex w-3/4 flex-col items-center rounded-md bg-black text-white">
        <BadgePreviewStatic
          previewImage={previewImage}
          isEditing={isEditing}
          selectedSize={selectedSize || 'A4'}
          badgeDimensions={badgeDimensions}
        />
      </div>

      {/* Modals */}
      <DisableBadgeModal
        isModalOpen={isModalOpen}
        closeModal={() => setIsModalOpen(false)}
        onConfirm={handleConfirmDisableAll}
      />
      <EnableBadgeModal
        isModalOpen={isEnableModalOpen}
        closeModal={() => setIsEnableModalOpen(false)}
        onConfirm={handleConfirmEnableAll}
      />
      <VerifyIdentityModal
        isModalOpen={isVerifyModalOpen}
        closeModal={() => setIsVerifyModalOpen(false)}
        entityName="Badge Configuration"
        onDelete={handleConfirmDeleteAll}
      />
      <DiscardChangesModal
        isModalOpen={isDiscardModalOpen}
        closeModal={() => setIsDiscardModalOpen(false)}
        entityName="Badge Configuration"
        handleDiscard={handleDiscard}
      />
      <SaveChangesModal
        isModalOpen={isSaveModalOpen}
        closeModal={() => setIsSaveModalOpen(false)}
        handleSave={handleConfirmSave}
        entityName="Badge Configuration"
      />
    </div>
  );
}
