'use client';
import { infoToast } from '@/constants/toast-config';
import { X } from 'lucide-react';
import Link from 'next/link';
import BadgePreviewConstant from './badge-preview-constant';
import { Button } from './ui/button';

interface BadgeContainerProps {
  onClose: () => void;
}

const BadgeContainer: React.FC<BadgeContainerProps> = ({ onClose }) => {
  const handlePrint = () => {
    infoToast(10);
    window.location.href = '/dashboard/users';
  };

  return (
    <div className="w-1/3">
      {' '}
      {/* Adjust width as needed */}
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900">Badge Preview</h1>
        {/* Add onClick handler to the X icon */}
        <X className="cursor-pointer text-black" onClick={onClose} />
      </div>
      <div className="h-[85vh]">
        <BadgePreviewConstant />
      </div>
      <div className="mt-7 flex w-full justify-end space-x-3">
        <Link href="/dashboard/users">
          <Button className="bg-gray-300 text-black hover:bg-gray-100">
            Cancel
          </Button>
        </Link>
        <Link href={'/dashboard/users'}>
          <Button className="bg-maroon">Add More</Button>
        </Link>
        <Button className="bg-maroon" onClick={handlePrint}>
          Print Badges
        </Button>
      </div>
    </div>
  );
};

export default BadgeContainer;
