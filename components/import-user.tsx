'use client';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useCallback, useState } from 'react';
import toast from 'react-hot-toast';
import { X } from 'lucide-react';
import { CustomUser } from '@/auth.config';
import { Button } from '@/components/ui/button';
import { useTournament } from '@/context/TournamentContext';
import FolderIcon from '@/public/folder-open.svg';
import PaperClipIcon from '@/public/paperclip.svg';
import { useCreateUsers } from '@/react-query/hooks/users/useCreateUsers';
import ButtonLoader from './loaders/ButtonLoader';

interface ImportUsersProps {
  onBack: () => void;
}

const ImportUsers = ({ onBack }: ImportUsersProps) => {
  const router = useRouter();
  const { data: session } = useSession();
  const { tournamentId } = useTournament();

  const person = session?.user as CustomUser;
  const token = person?.token;
  const { role: userRole } = person;

  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const { mutateAsync: createUsers, isPending: createUsersPending } =
    useCreateUsers({ token });

  const validateFile = (file: File): boolean => {
    const allowedExtensions = ['.csv', '.xlsx', '.xls'];
    const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
    
    if (!allowedExtensions.includes(fileExtension)) {
      toast.error('Please upload a CSV or Excel file');
      return false;
    }

    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {
      toast.error('File size should be less than 5MB');
      return false;
    }

    return true;
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files ? event.target.files[0] : null;

    if (selectedFile && validateFile(selectedFile)) {
      setFile(selectedFile);
    }
    event.target.value = '';
  };

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];

    if (droppedFile && validateFile(droppedFile)) {
      setFile(droppedFile);
    }
  }, []);

  const handleRemoveFile = () => {
    setFile(null);
  };

  const handleImport = async () => {
    if (!file) {
      toast.error('Please select a .csv file first!');
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('tournamentId', tournamentId?.toString() ?? '');
    formData.append('userRole', userRole ?? '');

    try {
      const response = await createUsers(formData);

      toast.success('People successfully created');

      response?.error?.map((item: any) =>
        toast.error(item?.email + ' ' + item?.error)
      );

      router.push('/dashboard/users');
    } catch (error) {
      toast.error('Error creating people');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center space-x-4 px-6 pb-6">
      <div className="flex h-full w-2/3 flex-col">
        <h2 className="text-xl font-semibold text-gray-800">Create New Individual</h2>

        <div
          className={`mt-6 flex min-h-[85vh] flex-col items-center justify-center rounded-lg border-2 ${
            isDragging ? 'border-maroon bg-maroon/5' : 'border-dashed'
          } bg-white p-6 transition-colors duration-200`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <input
            type="file"
            accept=".csv,.xlsx,.xls"
            onChange={handleFileChange}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload" className="cursor-pointer">
            <div className="flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gray-200">
                <Image src={FolderIcon} alt="Folder Icon" className="size-12" />
              </div>
              <p className="mt-4 text-gray-600">
                Drag your Excel or CSV file here or{' '}
                <span className="cursor-pointer text-maroon">
                  click to upload
                </span>
              </p>
              <div className="mt-2 flex items-center space-x-2 text-gray-600">
                <Image
                  src={PaperClipIcon}
                  alt="Paper Clip Icon"
                  className="inline size-5"
                />
                <p>{file ? file.name : 'No file added'}</p>
                {file && (
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleRemoveFile();
                    }}
                    className="ml-2 rounded-full p-1 hover:bg-gray-100"
                  >
                    <X className="h-4 w-4 text-gray-500" />
                  </button>
                )}
              </div>
            </div>
          </label>
        </div>

        <div className="mt-6 flex justify-between">
          <Button variant="faded" onClick={onBack}>
            Back
          </Button>
          {file && (
            <Button
              variant="faded"
              disabled={!file || isUploading || createUsersPending}
              onClick={handleImport}
            >
              {createUsersPending || isUploading ? <ButtonLoader /> : 'Import'}
            </Button>
          )}
        </div>
      </div>

      <div className="flex w-1/3 flex-col p-6">
        <p className="mb-4 text-gray-600">
          Super Admins can upload people in bulk using a CSV file. The
          file must contain mandatory fields:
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
          <Link href="/template.csv" className="text-maroon underline">
            here
          </Link>{' '}
          to download the &quot;Import People Template&quot;.
        </p>
      </div>
    </div>
  );
};

export default ImportUsers;
