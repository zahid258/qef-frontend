import React from 'react';
import { toast } from 'react-hot-toast';
import { Button } from '@/components/ui/button';
import { cssSmallText } from '@/utils/CSS.util';
import { BadgePaperTypes } from '@/components/Badge/Badge.helper';
import { validateFileSize } from './utils';

type Props = {
  isPending: boolean;
  badgeFiles: any;
  handleFileChange: (e: any, size: BadgePaperTypes) => void;
  handleCreateSingleClick: (size: BadgePaperTypes) => void;
  handlePreview: (size: BadgePaperTypes) => void;
};

const BadgeCreateSection = ({
  isPending,
  badgeFiles,
  handleFileChange,
  handleCreateSingleClick,
  handlePreview
}: Props) => {
  const handleFileChangeWithValidation = (
    e: React.ChangeEvent<HTMLInputElement>,
    size: BadgePaperTypes
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!validateFileSize(file.size)) {
      toast.error(`File size for ${size} badge must be less than 10MB`);
      e.target.value = '';
      return;
    }
    handleFileChange(e, size);
  };

  return Object.keys(badgeFiles).map((size) => (
    <div
      key={size}
      className="flex h-[calc(100vh-10rem)] flex-col space-y-2 rounded-md border bg-gray-50 p-4"
    >
      <h3
        className={`${cssSmallText} mb-2 font-normal capitalize text-gray-500`}
      >{`Upload ${size} Background`}</h3>

      <input
        type="file"
        accept=".jpg, .jpeg, .png"
        onChange={(e) =>
          handleFileChangeWithValidation(e, size as BadgePaperTypes)
        }
        className="text-13px mb-2 text-gray-500"
      />
      <div className="h-5 w-full overflow-hidden">
        {badgeFiles[size as BadgePaperTypes] ? (
          <p className="max-w-full truncate text-sm text-black">
            {badgeFiles[size as BadgePaperTypes]?.name}
          </p>
        ) : (
          <p className="text-sm">No File Chosen</p>
        )}
      </div>
      <Button
        variant="maroon"
        disabled={isPending}
        onClick={() => handleCreateSingleClick(size as BadgePaperTypes)}
      >
        Upload
      </Button>
      <Button
        variant="faded"
        className="mt-2"
        onClick={() => handlePreview(size as BadgePaperTypes)}
        disabled={!badgeFiles[size as BadgePaperTypes]}
      >
        Preview
      </Button>
    </div>
  ));
};

export default BadgeCreateSection;
