import { DropdownMenu } from '@radix-ui/react-dropdown-menu';
import { BanIcon, Edit, Trash } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';
import enableDisable from '@/public/enable-Disable.svg';
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import ThreeDot from '@/components/ui/ThreeDot';

type Props = {
  isActive: boolean;
  handleEditClick: () => void;
  handleDisableClick: () => void;
  handleEnableClick: () => void;
  handleDeleteClick: () => void;
};

const BadgePageListDropdown = ({
  isActive,
  handleEditClick,
  handleDisableClick,
  handleEnableClick,
  handleDeleteClick
}: Props) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <DropdownMenu open={dropdownOpen} onOpenChange={setDropdownOpen}>
      <DropdownMenuTrigger className="outline-none">
        <ThreeDot />
      </DropdownMenuTrigger>

      {isActive ? (
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            className="text-md flex cursor-pointer gap-3 p-2 hover:bg-gray-100"
            onClick={handleEditClick}
          >
            <Edit className="h-5 w-5" />
            Edit
          </DropdownMenuItem>

          <DropdownMenuItem
            className="text-md flex cursor-pointer gap-3 p-2 hover:bg-gray-100"
            onClick={handleDisableClick}
          >
            <BanIcon className="h-5 w-5" />
            Disable
          </DropdownMenuItem>
        </DropdownMenuContent>
      ) : (
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            className="text-md flex cursor-pointer gap-3 p-2 hover:bg-gray-100"
            onClick={handleEnableClick}
          >
            <Image src={enableDisable} alt="" className="h-5 w-5" />
            Enable
          </DropdownMenuItem>

          <DropdownMenuItem
            className="text-md flex cursor-pointer gap-3 p-2 hover:bg-gray-100"
            onClick={handleDeleteClick}
          >
            <Trash className="h-5 w-5" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      )}
    </DropdownMenu>
  );
};

export default BadgePageListDropdown;
