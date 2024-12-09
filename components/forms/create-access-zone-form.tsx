/* eslint-disable max-lines */
'use client';
import { X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import { validateFileSize } from '@/components/pages/badge-configuration/utils';
import { useTournament } from '@/context/TournamentContext';
import { useCreateAccessZone } from '@/react-query/hooks/accessZone/useCreateAccessZone';
import ButtonLoader from '../loaders/ButtonLoader';
import DiscardChangesModal from '../modal/discard-changes-modal';
import { Input } from '../ui/input';
import { Switch } from '../ui/switch';

interface CreateAccessZoneFormProps {
  onClose: () => void;
}

const CreateAccessZoneForm = ({ onClose }: CreateAccessZoneFormProps) => {
  const [zoneName, setZoneName] = useState('');
  const [zoneAbbreviation, setZoneAbbreviation] = useState('');
  const [isProtected, setIsProtected] = useState(false);
  const [zoneColor, setZoneColor] = useState('');
  const [customColor, setCustomColor] = useState('');
  const [file, setFile] = useState<File | undefined>(undefined);
  const [isDiscardModalOpen, setIsDiscardModalOpen] = useState(false);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user.token;

  const { tournamentId } = useTournament();

  const {
    mutate: createZone,
    isPending,
    isError,
    error,
    isSuccess
  } = useCreateAccessZone();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];

    if (selectedFile) {
      if (!validateFileSize(selectedFile.size)) {
        toast.error('Image size must be less than 10MB');
        e.target.value = '';
        return;
      }
      setFile(selectedFile);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!zoneName || !zoneAbbreviation) {
      toast.error('Please provide both the Access Zone Name and Abbreviation.');
      return;
    }

    const formData = new FormData();
    formData.append('tournamentId', String(tournamentId));
    formData.append('name', zoneName);
    formData.append('abbreviation', zoneAbbreviation);
    formData.append('color', zoneColor || customColor);
    formData.append('requiresApproval', 'false');
    formData.append('isProtected', String(isProtected));

    if (file) {
      // Check file size again before submission
      const maxFileSize = 5 * 1024 * 1024; // 5MB in bytes

      if (file.size > maxFileSize) {
        toast.error(
          'Image size exceeds the allowed limit of 5MB. Please upload a smaller file.'
        );
        return;
      }

      formData.append('icon', file);
    }

    createZone({
      token,
      formData
    });
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success('Access Zone created successfully!');
      onClose();
    }

    if (isError) {
      // Provide detailed error handling for duplicate name error
      if (error instanceof Error) {
        const errorMessage = error.message.toLowerCase();

        if (
          errorMessage.includes('duplicate') ||
          errorMessage.includes('already exists')
        ) {
          toast.error('An access zone with this name already exists.');
        } else {
          toast.error('Error creating access zone.');
        }
      } else {
        toast.error('Error creating access zone.');
      }
    }
  }, [isError, isSuccess]);

  const handleDiscard = () => {
    onClose();
    setZoneName(''); // Reset zone name
    setZoneAbbreviation(''); // Reset abbreviation
    setIsProtected(false); // Reset protected switch
    setZoneColor(''); // Reset selected color
    setCustomColor(''); // Reset custom color
    setFile(undefined); // Reset uploaded file
  };

  const handleDiscardClick = () => {
    setIsDiscardModalOpen(true);
  };

  const handleDiscardModalClose = () => {
    setIsDiscardModalOpen(false);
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
      setFile(droppedFile);
    }
  };

  const handleRemoveImage = () => {
    setFile(undefined);
    // Reset the file input
    const fileInput = document.getElementById('upload') as HTMLInputElement;

    if (fileInput) {
      fileInput.value = '';
    }
  };

  return (
    <>
      <>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-normal text-black">
            Create New Access Zone
          </h2>
          <button className="focus:outline-none" onClick={onClose}>
            <X className="text-black" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Access Zone Name */}
          <div>
            <Input
              type="text"
              value={zoneName}
              onChange={(e) => setZoneName(e.target.value)}
              label="Access Zone Name"
              required={true}
              placeholder="Parking Zone"
              className="mt-1"
            />
          </div>

          {/* Access Zone Abbreviation */}
          <div>
            <Input
              type="text"
              value={zoneAbbreviation}
              onChange={(e) => setZoneAbbreviation(e.target.value)}
              label="Access Zone Abbreviation"
              required={true}
              placeholder="PRKG"
              className="mt-1"
            />
          </div>

          {/* Protected Zone Toggle */}
          <div className="flex h-14 items-center justify-between rounded-lg bg-white p-4 shadow-sm">
            <div className="flex items-center">
              <label className="mr-2 text-sm font-medium text-gray-700">
                Protected Zone
              </label>
              <div className="group relative">
                <div className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-blue-500 text-white">
                  !
                </div>
                <div className="absolute left-1/2 mt-2 w-48 -translate-x-1/2 rounded-lg bg-gray-800 p-2 text-xs text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                  A protected zone limits access and controls sensitive areas.
                </div>
              </div>
            </div>

            <Switch
              checked={isProtected}
              onCheckedChange={(checked) => setIsProtected(checked)}
            />
          </div>

          {/* Access Zone Color */}
          <div className="rounded-lg bg-white p-4 shadow-sm">
            <label className="block text-sm font-medium text-gray-700">
              Access Zone Color
            </label>
            <div className="mt-2 grid grid-cols-6 gap-3">
              {/* Color options */}
              {[
                '#FF0000',
                '#00FF00',
                '#0000FF',
                '#FFFF00',
                '#FFA500',
                '#FFC0CB',
                '#800080',
                '#008080',
                '#00FFFF',
                '#000000',
                '#FFFFFF',
                '#808080'
              ].map((color) => (
                <div
                  key={color}
                  onClick={() => {
                    setZoneColor(color);
                    setCustomColor(color); // Reset custom color when selecting a predefined color
                  }}
                  className={`h-8 w-8 cursor-pointer rounded-full border ${
                    zoneColor === color
                      ? 'border-2 border-black shadow-[0_0_10px_rgba(0,0,0,0.5)]'
                      : 'border-gray-300'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700">
                Custom Color
              </label>
              <div className="mt-2 flex items-center">
                {/* Color Picker */}
                <input
                  type="color"
                  value={customColor || zoneColor}
                  onChange={(e) => {
                    setCustomColor(e.target.value);
                    setZoneColor(''); // Reset predefined color when choosing a custom color
                  }}
                  className="mr-2 h-8 w-8 cursor-pointer rounded-md border shadow-sm"
                />
                {/* Hex Code Input */}
                <div className="relative">
                  <span className="absolute left-2 top-2 text-gray-400">#</span>
                  <input
                    type="text"
                    value={customColor.replace('#', '')} // Show hex value without the leading #
                    onChange={(e) => {
                      const value = e.target.value
                        .replace(/[^A-Fa-f0-9]/gi, '') // Allow only hex characters
                        .substring(0, 6); // Limit input to 6 characters
                      setCustomColor(`#${value}`); // Add # prefix automatically
                      setZoneColor(''); // Clear predefined color when custom hex is entered
                    }}
                    placeholder="000000"
                    maxLength={6} // Enforce input length at the HTML level
                    className="block w-full rounded-md border-gray-300 bg-white p-2 pl-7  text-gray-400 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                  />
                </div>
              </div>
            </div>
          </div>



          {/* Upload Photo */}
          <div className="rounded-lg bg-white p-4 shadow-sm">
            <label className="block text-sm font-medium text-gray-700">
              Upload Photo
            </label>
            <div
              className="mt-2 flex items-center justify-center rounded-md border-2 border-dashed border-gray-300 p-6"
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              <input
                type="file"
                onChange={handleFileChange}
                className="hidden"
                id="upload"
              />
              <label
                htmlFor="upload"
                className="hover:text-maroon-600 cursor-pointer text-gray-500"
              >
                <div className="flex flex-col items-center">
                  <svg
                    className="mb-2 h-10 w-10 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 7V6a2 2 0 012-2h6l2 2h6a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2v-1"
                    />
                  </svg>
                  {file ? (
                    file.name
                  ) : (
                    <span>
                      Drag your file here or{' '}
                      <span className="text-maroon-600">click to upload</span>
                    </span>
                  )}
                </div>
              </label>
            </div>
            {file && (
              <div className="mt-2 flex items-center justify-between">
                <p className="text-sm text-gray-500">
                  <span className="mr-2 inline-block">
                    <svg
                      className="inline h-5 w-5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M16 12h-4m0 0V8m0 4v4m4-10a2 2 0 01-2-2 2 2 0 01-2 2 2 2 0 00-2 2 2 2 0 012 2 2 2 0 002-2 2 2 0 012-2"
                      />
                    </svg>
                  </span>
                  {file.name} (click to change)
                </p>
                <button
                  onClick={handleRemoveImage}
                  className="text-sm text-red-500 hover:underline"
                >
                  Remove Image
                </button>
              </div>
            )}
            {!file && (
              <p className="mt-2 text-sm text-gray-500">No file added</p>
            )}
          </div>
          {/* Submit/Discard buttons */}
          <div className="flex items-center justify-end space-x-5">
            <button
              type="button"
              className="rounded-md bg-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-400"
              onClick={handleDiscardClick}
            >
              Discard
            </button>
            <button
              type="submit"
              className="rounded-md bg-maroon px-4 py-2 text-white hover:bg-red-900"
              disabled={isPending}
            >
              {isPending ? <ButtonLoader /> : 'Create Zone'}
            </button>
          </div>
        </form>
      </>
      <DiscardChangesModal
        isModalOpen={isDiscardModalOpen}
        closeModal={handleDiscardModalClose}
        entityName="Access Zone"
        handleDiscard={handleDiscard}
      />
    </>
  );
};

export default CreateAccessZoneForm;
