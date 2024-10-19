'use client';
import { X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import ButtonLoader from '../loaders/ButtonLoader';

interface CreateAccessZoneFormProps {
  onClose: () => void;
}

const CreateAccessZoneForm = ({ onClose }: CreateAccessZoneFormProps) => {
  const [zoneName, setZoneName] = useState('');
  const [zoneAbbreviation, setZoneAbbreviation] = useState('');
  const [isProtected, setIsProtected] = useState(false);
  const [zoneColor, setZoneColor] = useState('');
  const [customColor, setCustomColor] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [isPending, setIsPending] = useState(false);

  const { data: session } = useSession();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsPending(true);

    setTimeout(() => {
      setIsPending(false);
      toast.success('Access Zone created successfully!');
      onClose(); // Close the form on success
    }, 2000);
  };

  return (
    <div className="px-5 pb-5 md:w-2/5">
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
          <label className="block text-sm font-medium text-gray-700">
            Access Zone Name
          </label>
          <input
            type="text"
            value={zoneName}
            onChange={(e) => setZoneName(e.target.value)}
            placeholder="Parking"
            required
            className="mt-1 block w-full rounded-md border-gray-300 bg-white p-2 text-black shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>

        {/* Access Zone Abbreviation */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Access Zone Abbreviation
          </label>
          <input
            type="text"
            value={zoneAbbreviation}
            onChange={(e) => setZoneAbbreviation(e.target.value)}
            placeholder="PRKG"
            required
            className="mt-1 block w-full rounded-md border-gray-300 bg-white p-2 text-black shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>

        {/* Protected Zone Toggle */}
        <div className="flex items-center">
          <label className="mr-3 text-sm font-medium text-gray-700">
            Protected Zone
          </label>
          <input
            type="checkbox"
            checked={isProtected}
            onChange={(e) => setIsProtected(e.target.checked)}
            className="h-5 w-5 rounded-md"
          />
        </div>

        {/* Access Zone Color */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Access Zone Color
          </label>
          <div className="mt-2 grid grid-cols-6 gap-2">
            {/* Color options - replace '#' with respective color values */}
            {['#FF0000', '#00FF00', '#0000FF', '#FFFF00'].map((color) => (
              <div
                key={color}
                onClick={() => setZoneColor(color)}
                className={`h-8 w-8 cursor-pointer rounded-full border ${
                  zoneColor === color ? 'border-black' : ''
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          <div className="mt-2">
            <label className="block text-sm font-medium text-gray-700">
              Custom Color
            </label>
            <input
              type="text"
              value={customColor}
              onChange={(e) => setCustomColor(e.target.value)}
              placeholder="#"
              className="mt-1 block w-full rounded-md border-gray-300 bg-white p-2 text-black shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Upload Photo */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Upload Photo
          </label>
          <div className="mt-1 flex items-center justify-center rounded-md border-2 border-dashed border-gray-300 p-4">
            <input
              type="file"
              onChange={handleFileChange}
              className="hidden"
              id="upload"
            />
            <label
              htmlFor="upload"
              className="cursor-pointer text-blue-500 hover:text-blue-600"
            >
              {file ? file.name : 'Drag your file here or click to upload'}
            </label>
          </div>
          {file && (
            <p className="mt-1 text-sm text-gray-500">File: {file.name}</p>
          )}
        </div>

        {/* Submit/Discard buttons */}
        <div className="flex items-center justify-end space-x-5">
          <button
            type="button"
            className="rounded-md bg-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-400"
            onClick={onClose}
          >
            Discard
          </button>
          <button
            type="submit"
            className="rounded-md bg-red-600 px-4 py-2 text-white hover:bg-red-700"
            disabled={isPending}
          >
            {isPending ? <ButtonLoader /> : 'Create Zone'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateAccessZoneForm;
