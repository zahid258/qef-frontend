import { Button } from '@/components/ui/button';
import { cssSmallText } from '@/utils/CSS.util';
import { BadgeSize } from './badge-preview';

type Props = {
  isPending: boolean;
  badgeFiles: any;
  handleFileChange: (e: any, size: BadgeSize) => void;
  handleCreateSingleClick: (size: BadgeSize) => void;
  handlePreview: (size: BadgeSize) => void;
};

const BadgeCreateSection = ({
  isPending,
  badgeFiles,
  handleFileChange,
  handleCreateSingleClick,
  handlePreview
}: Props) => {
  return Object.keys(badgeFiles).map((size) => (
    <div
      key={size}
      className="flex flex-col space-y-2 rounded-md border bg-gray-50 p-4"
    >
      <h3
        className={`${cssSmallText} mb-2 font-normal capitalize text-gray-500`}
      >{`Upload ${size} Background`}</h3>

      <input
        type="file"
        accept=".jpg, .jpeg, .png"
        onChange={(e) => handleFileChange(e, size as BadgeSize)}
        className="text-13px mb-2"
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
  ));
};

export default BadgeCreateSection;
