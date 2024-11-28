/* eslint-disable max-lines */
'use client';
import { useSession } from 'next-auth/react';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import ButtonLoader from '@/components/loaders/ButtonLoader';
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
import { badgeDimensions, BadgeSize } from './badge-preview';
import BadgePreviewStatic from './badge-preview-static';
import BadgeCreateSection from './BadgeCreateSection';
import BadgeEditSection from './BadgeEditSection';
import BadgePagesListSection from './BadgePagesListSection';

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

  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<BadgeSize | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [isEnableModalOpen, setIsEnableModalOpen] = useState(false);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isDiscardModalOpen, setIsDiscardModalOpen] = useState(false);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] =
    useState<BadgeTemplate | null>(null);

  const { tournamentId } = useTournament();

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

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
      const errorMessage = updateError?.toString() || '';

      if (errorMessage.includes('File size too large')) {
        toast.error('File size must be less than 10MB');
      } else {
        toast.error('Failed to update badge template.');
      }
    }
  }, [updateSuccess, updateError]);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    size: BadgeSize,
    template?: BadgeTemplate
  ) => {
    const file = e.target.files?.[0];

    if (file) {
      // New file uploaded: show preview of new file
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

  const handleSaveSingleTemplate = async (template: BadgeTemplate) => {
    const size = template.fields.size as BadgeSize;
    const file = badgeFiles[size];

    const formData = new FormData();
    formData.append('template_name', template.template_name);
    formData.append('fields[color]', 'orange');
    formData.append('fields[size]', size);
    formData.append('fields[tournamentId]', String(tournamentId));
    formData.append('fields[status]', 'active');

    if (file) {
      formData.append('fields[logo]', file);
    } else if (template.fields.logo) {
      formData.append('fields[logo]', template.fields.logo);
    } else {
      toast.error(`No logo provided for the ${size} template.`);
      return false;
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
      return true;
    } catch (error) {
      console.error(
        `Failed to update template ${template.badge_template_id}`,
        error
      );
      toast.error(`Failed to update badge template for ${size}.`);
      return false;
    }
  };

  const handlePreview = (size: BadgeSize, template?: BadgeTemplate) => {
    // Check if a new file has been uploaded for this size
    const file = badgeFiles[size];

    if (file) {
      // If a new file is available, create a preview URL from it
      const imageUrl = URL.createObjectURL(file);
      setPreviewImage(imageUrl);
      setSelectedSize(size);
    } else if (template) {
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
          } catch (error: any) {
            const errorMessage =
              error?.message || 'An unexpected error occurred.';
            console.error('Error during mutation:', errorMessage);
            toast.error(errorMessage);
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

  const handleConfirmSave = async () => {
    if (templates?.templates) {
      setIsEditing(false);

      // Create an array of promises for each template update
      const updatePromises = templates.templates.map(async (template) => {
        return handleSaveSingleTemplate(template);
      });

      const updateResults = await Promise.all(updatePromises);

      // Check if all updates were successful
      const allUpdatesSuccessful = updateResults.every(
        (result) => result === true
      );

      if (allUpdatesSuccessful) {
        toast.success('All badge templates updated successfully.');
        setIsSaveModalOpen(false);
        setIsCreated(true);
        setIsEditing(false);
      } else {
        toast.error('Some templates failed to update. Please try again.');
        setIsEditing(true);
      }
    } else {
      console.error('No templates available for update.');
    }
  };

  const handleConfirmDiscard = () => {
    setBadgeFiles({
      A4: null,
      A5: null,
      A6: null,
      A7: null
    });

    setPreviewImage(null);
    setSelectedSize(null);

    setIsEditing(false);
    setIsCreated(true);

    setIsDiscardModalOpen(false);

    if (templates?.templates && templates.templates.length > 0) {
      const firstTemplate = templates.templates[0];
      setSelectedTemplate(firstTemplate);

      if (firstTemplate.fields.logo) {
        setPreviewImage(firstTemplate.fields.logo);
        setSelectedSize(firstTemplate.fields.size as BadgeSize);
      }
    }

    toast.success('Changes discarded successfully');
  };

  const handleEditClick = () => {
    setIsEditing(true);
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

    const formData = new FormData();
    formData.append('template_name', `Badge Template ${size}`);
    formData.append('fields[color]', 'orange');
    formData.append('fields[size]', size);
    formData.append('fields[tournamentId]', String(tournamentId));
    formData.append('fields[status]', 'active');
    formData.append('fields[logo]', file);

    try {
      await createBadgeTemplate({ token, formData });
      toast.success(
        `New badge configuration for ${size} has been successfully created.`
      );
    } catch (error: any) {
      const errorMessage = error?.message || 'An unexpected error occurred.';
      console.error('Error during mutation:', errorMessage);
      toast.error(errorMessage);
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

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
      {/* Show editing form only if in edit mode or not created yet */}
      <div className="col-span-1 gap-4 sm:col-span-12 lg:col-span-4 2xl:col-span-3">
        {!isCreated ? (
          <>
            {/* Scroll Area - X in sm | Y in lg */}
            <div className="no-scrollbar flex flex-row gap-4 overflow-auto lg:h-[calc(100vh-12rem)] lg:flex-col">
              {isEditing ? (
                // Show multiple fields in editing mode (one for each template)
                <BadgeEditSection
                  templates={templates}
                  updating={updating}
                  handleFileChange={handleFileChange}
                  handleSaveSingleTemplate={handleSaveSingleTemplate}
                  handlePreview={handlePreview}
                />
              ) : (
                // Show multiple fields when not editing (creating new badges)
                <BadgeCreateSection
                  isPending={isPending}
                  badgeFiles={badgeFiles}
                  handleFileChange={handleFileChange}
                  handleCreateSingleClick={handleCreateSingleClick}
                  handlePreview={handlePreview}
                />
              )}
            </div>

            {/* Actions */}
            {isEditing ? (
              <div className="mt-2 flex justify-end space-x-4">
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
              <div className="mt-2 flex justify-end space-x-4">
                <Button
                  variant="maroon"
                  onClick={handleCreateClick}
                  // disabled={!Object.values(badgeFiles).some((file) => file)}
                >
                  {isPending ? <ButtonLoader /> : 'Create'}
                </Button>
              </div>
            )}
          </>
        ) : (
          <BadgePagesListSection
            isActive={isActive}
            templates={templates}
            selectedTemplate={selectedTemplate}
            handleEditClick={handleEditClick}
            handleDisableClick={handleDisableClick}
            handleEnableClick={handleEnableClick}
            handleDeleteClick={handleDeleteClick}
            handlePreviewClick={handlePreviewClick}
          />
        )}
      </div>

      <div className="col-span-1 gap-4 sm:col-span-12 lg:col-span-8 2xl:col-span-9">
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
        handleDiscard={handleConfirmDiscard}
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
