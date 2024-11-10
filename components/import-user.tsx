'use client';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface ImportUsersProps {
  isModalOpen: any;
  closeModal: () => void;
}

const ImportUsers = ({ isModalOpen, closeModal }: ImportUsersProps) => {
  const [file, setFile] = useState<File | null>(null);
  const router = useRouter();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files ? event.target.files[0] : null;
    setFile(selectedFile);
  };

  const handleImport = () => {
    if (file) {
      console.log('Importing file...');
      router.push('/dashboard/users/import');
    } else {
      console.warn('No file selected for import');
    }
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="flex w-full max-w-3xl bg-white p-6 text-black">
        {/* Left Side: File Upload Section */}
        <div className="w-2/3 border-r border-gray-300 p-4">
          <DialogHeader>
            <DialogTitle className="text-2xl font-medium text-gray-800">
              Create New User
            </DialogTitle>
          </DialogHeader>

          <div className="mt-6 flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-6">
            <input
              type="file"
              accept=".csv, .xls, .xlsx"
              onChange={handleFileChange}
              className="hidden"
              id="file-upload"
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              <div className="flex flex-col items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-200">
                  <span className="text-gray-500">📁</span>
                </div>
                <p className="mt-4 text-gray-600">
                  Drag your Excel or CSV file here or{' '}
                  <span className="cursor-pointer text-maroon">
                    click to upload
                  </span>
                </p>
                <p className="mt-2 text-gray-400">
                  {file ? file.name : 'No file added'}
                </p>
              </div>
            </label>
          </div>

          <Button
            onClick={closeModal}
            className="mt-6 w-full bg-gray-200 text-gray-800 hover:bg-gray-300"
          >
            Back
          </Button>
        </div>

        {/* Right Side: Information Section */}
        <div className="flex w-1/3 flex-col p-4">
          <p className="mb-4 text-gray-600">
            Super Admins can upload users in bulk using an Excel or CSV file.
            The file must contain mandatory fields:
          </p>
          <ul className="mb-4 list-inside list-disc text-gray-600">
            <li>Full Name</li>
            <li>Email Address</li>
            <li>Role Category</li>
            <li>Sub-Role Category</li>
            <li>Access Zone (abbreviated)</li>
          </ul>
          <p className="mb-6 text-gray-600">
            Click{' '}
            <Link href="/path-to-template" className="text-maroon underline">
              here
            </Link>{' '}
            to download the “Import Users Template”.
          </p>

          <Button
            className="mt-auto bg-maroon text-white hover:bg-darkmaroon"
            disabled={!file}
            onClick={handleImport}
          >
            Import
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ImportUsers;
