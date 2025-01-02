/* eslint-disable max-lines */
import { X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useEditAccessZone } from '@/react-query/hooks/accessZone/useEditAccessZone';
import { CustomUser } from '@/auth.config';
import { validateFileSize } from '@/components/pages/badge-configuration/utils';
import ButtonLoader from '../loaders/ButtonLoader';
import DiscardChangesModal from '../modal/discard-changes-modal';
import SaveAccessZoneModal from '../modal/save-access-zone-modal';
import { Input } from '../ui/input';
import { Switch } from '../ui/switch';

interface EditAccessZoneFormProps {
  onClose: () => void;
  zone: any;
}

const EditAccessZoneForm = ({ onClose, zone }: EditAccessZoneFormProps) => {
  const [zoneId, setZoneId] = useState('');
  const [tournamentId, setTournamentId] = useState('');
  const [zoneName, setZoneName] = useState('');
  const [zoneAbbreviation, setZoneAbbreviation] = useState('');
  const [isProtected, setIsProtected] = useState(false);
  const [zoneColor, setZoneColor] = useState('');
  const [customColor, setCustomColor] = useState('');
  const [file, setFile] = useState<File | undefined>(undefined);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [removeImage, setRemoveImage] = useState(false);
  const [isDiscardModalOpen, setIsDiscardModalOpen] = useState(false);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const {
    mutate: mutateAccessZone,
    isPending,
    isError,
    isSuccess,
    error
  } = useEditAccessZone();

  useEffect(() => {
    if (zone) {
      setZoneId(zone.zone_id);
      setTournamentId(zone.tournament_id);
      setZoneName(zone.name);
      setZoneAbbreviation(zone.abbreviation);
      setIsProtected(zone.is_protected);
      setFile(zone.icon);

      const predefinedColors = [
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
      ];

      if (predefinedColors.includes(zone.access_zone_color)) {
        setZoneColor(zone.access_zone_color);
        setCustomColor('');
      } else {
        setCustomColor(zone.access_zone_color);
        setZoneColor('');
      }
    }
  }, [zone]);

  useEffect(() => {
    if (isError) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Failed to update access zone information.'
      );
    }

    if (isSuccess) {
      toast.success('Update access zone details successfully.');

      // Reset all states
      setZoneId('');
      setTournamentId('');
      setZoneName('');
      setZoneAbbreviation('');
      setIsProtected(false);
      setZoneColor('');
      setFile(undefined);
      setCustomColor('');

      onClose();
    }
  }, [isError, isSuccess]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];

    if (selectedFile) {
      if (!validateFileSize(selectedFile.size)) {
        toast.error('Image size must be less than 10MB');
        e.target.value = '';
        return;
      }
      setFile(selectedFile);
      setRemoveImage(false);
    }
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
    setRemoveImage(true);
    // Reset the file input
    const fileInput = document.getElementById('upload') as HTMLInputElement;

    if (fileInput) {
      fileInput.value = '';
    }
  };

  const openConfirmationModal = () => {
    setIsModalOpen(true);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    openConfirmationModal();
  };

  const handleSave = () => {
    const alphanumericRegex = /^[a-zA-Z0-9\s]+$/;

    const trimmedZoneName = zoneName.trim();
    const trimmedZoneAbbreviation = zoneAbbreviation.trim();

    if (!trimmedZoneName || !trimmedZoneAbbreviation) {
      toast.error('Please provide both the Access Zone Name and Abbreviation.');
      setIsModalOpen(false);
      return;
    }

    if (!trimmedZoneName || !alphanumericRegex.test(trimmedZoneName)) {
      toast.error(
        'Access Zone Name must only contain alphabets, numbers, and spaces.'
      );
      setIsModalOpen(false);
      return;
    }

    if (
      !trimmedZoneAbbreviation ||
      !alphanumericRegex.test(trimmedZoneAbbreviation)
    ) {
      toast.error(
        'Access Zone Abbreviation must only contain alphabets, numbers, and spaces.'
      );
      setIsModalOpen(false);
      return;
    }

    const selectedColor = customColor || zoneColor;

    mutateAccessZone({
      token,
      id: zoneId,
      tournamentId,
      name: trimmedZoneName,
      abbreviation: trimmedZoneAbbreviation,
      color: selectedColor,
      isProtected,
      icon: file,
      removeIcon: removeImage
    });

    setIsModalOpen(false);
  };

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

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-normal text-black">Edit Access Zone</h2>
        <button className="focus:outline-none" onClick={onClose}>
          <X className="text-black" />
        </button>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* Access Zone Name */}
        <div>
          <Input
            type="text"
            value={zoneName}
            onChange={(e) => setZoneName(e.target.value)}
            label="Access Zone Name"
            required={true}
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
                  setCustomColor('');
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
              <input
                type="color"
                value={customColor || zoneColor}
                onChange={(e) => {
                  setCustomColor(e.target.value);
                  setZoneColor('');
                }}
                className="mr-2 h-8 w-8 cursor-pointer rounded-md border text-gray-400 shadow-sm"
              />
              <input
                type="text"
                value={customColor || zoneColor}
                onChange={(e) => {
                  const value = e.target.value
                    .replace(/[^A-Fa-f0-9]/g, '')
                    .substring(0, 6);
                  setCustomColor(`#${value}`);
                  setZoneColor('');
                }}
                placeholder="#000000"
                className="block w-full rounded-md border-gray-300 bg-white p-2 text-gray-400 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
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
                {/* Placeholder icon for file */}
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
          {file && (typeof file === 'string' ? file !== 'null' : true) ? (
            <div className="mt-2 flex items-center justify-between">
              {typeof file === 'string' ? (
                <img
                  src={file}
                  alt="Current Icon"
                  className="h-16 w-16 rounded-md"
                />
              ) : (
                <img
                  src={URL.createObjectURL(file)}
                  alt="New Icon"
                  className="h-16 w-16 rounded-md"
                />
              )}
              <button
                onClick={handleRemoveImage}
                className="ml-2 text-sm text-red-500 hover:underline"
              >
                Remove image
              </button>
            </div>
          ) : (
            <p className="mt-2 text-sm text-gray-500">No file added</p>
          )}

          {/* {file && (
            <div className="mt-2 flex items-center justify-between">
              <p className="mt-2 text-sm text-gray-500">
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
                      d="M15.172 7l-6.586 6.586a2 2 0 11-2.828-2.828L12.343 4H8m8 8h-6"
                    />
                  </svg>
                </span>
                {file.name}
              </p>
              <button
                onClick={handleRemoveImage} // Set file to null to remove it
                className="text-sm text-red-500 hover:underline"
              >
                Remove Image
              </button>
            </div>
          )} */}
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
            className="rounded-md bg-maroon px-4 py-2 text-white hover:bg-darkmaroon"
            disabled={isPending}
          >
            {isPending ? <ButtonLoader /> : 'Save'}
          </button>
        </div>
      </form>
      <SaveAccessZoneModal
        isModalOpen={isModalOpen}
        handleSave={handleSave}
        closeModal={() => setIsModalOpen(false)}
      />
      <DiscardChangesModal
        isModalOpen={isDiscardModalOpen}
        closeModal={handleDiscardModalClose}
        entityName="Access Zone"
        handleDiscard={handleDiscard}
      />
    </>
  );
};

export default EditAccessZoneForm;
