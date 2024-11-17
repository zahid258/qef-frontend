'use client';
import { Button } from '@/components/ui/button';
import FolderIcon from '@/public/folder-open.svg';
import PaperClipIcon from '@/public/paperclip.svg';
import Image from 'next/image';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { useState } from 'react';
import { errorToast, infoToast, successToast } from '../constants/toast-config';
import toast from 'react-hot-toast';
import { useCreateUsers } from '@/react-query/hooks/users/useCreateUsers';
import { CustomUser } from '@/auth.config';
import { useRouter } from 'next/navigation';
import ButtonLoader from './loaders/ButtonLoader';
import { useTournament } from '@/context/TournamentContext';

interface ImportUsersProps {
  onBack: () => void;
}

const ImportUsers = ({ onBack }: ImportUsersProps) => {
  const router = useRouter();
  const { data: session } = useSession();
  const { tournamentId } = useTournament();

  const person = session?.user as CustomUser;
  const token = person?.token;

  const [file, setFile] = useState<File | null>(null);

  const {
    mutateAsync: createUsers,
    isPending: createUsersPending,
    isSuccess: createusersSuccess,
    isError: createUsersError
  } = useCreateUsers({ token });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files ? event.target.files[0] : null;
    setFile(selectedFile);
  };

  const handleImport = async () => {
    if (!file) {
      toast.error('Please select a .csv file first!');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('tournamentId', tournamentId?.toString() ?? '');

    try {
      const response = await createUsers(formData);

      toast.success('Users successfully created');

      response?.error?.map((item: any) =>
        toast.error(item?.email + ' ' + item?.error)
      );

      router.push('/dashboard/users');
    } catch (error) {
      toast.error('Error creating users');
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center space-x-4 px-6 pb-6">
      <div className="flex h-full w-2/3 flex-col">
        <h2 className="text-xl font-semibold text-gray-800">Create New User</h2>

        <div className="mt-6 flex min-h-[85vh] flex-col items-center justify-center rounded-lg border-2 border-dashed bg-white p-6">
          <input
            type="file"
            accept=".csv"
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
              </div>
            </div>
          </label>
        </div>

        <div className="mt-6 flex">
          <Button
            onClick={onBack}
            className="bg-gray-200 text-gray-800 hover:bg-gray-300"
          >
            Back
          </Button>
        </div>
      </div>

      <div className="flex w-1/3 flex-col p-6">
        <p className="mb-4 text-gray-600">
          Super Admins can upload users in bulk using an Excel or CSV file. The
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
          <Link href="/path-to-template" className="text-maroon underline">
            here
          </Link>{' '}
          to download the “Import Users Template”.
        </p>

        {/* Import Button */}
      </div>
      <div className="mt-auto flex justify-end">
        {createUsersPending ? (
          <ButtonLoader />
        ) : (
          <Button
            className="bg-maroon text-white hover:bg-darkmaroon"
            disabled={!file}
            onClick={handleImport}
          >
            Import
          </Button>
        )}
      </div>
    </div>
  );
};

export default ImportUsers;
