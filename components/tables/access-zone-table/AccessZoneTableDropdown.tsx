import {
  DropdownMenuContent,
  DropdownMenuItem
} from '@radix-ui/react-dropdown-menu';
import { useState } from 'react';
import { BanIcon, Edit } from 'lucide-react';
import Image from 'next/image';
import {
  DropdownMenu,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import ThreeDot from '@/components/ui/ThreeDot';
import enableDisable from '@/public/enable-Disable.svg';

type Props = {
  showDelete: boolean;
  onEditClick: () => void;
  openEnableModal: () => void;
  openDisableModal: (zone: any) => void;
  openVerifyIdentityModal: (zone: any) => void;
};

const AccessZoneTableDropdown = ({
  showDelete,
  onEditClick,
  openEnableModal,
  openDisableModal,
  openVerifyIdentityModal
}: Props) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
      <DropdownMenuTrigger className="outline-none">
        <ThreeDot />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuItem
          className="text-md flex cursor-pointer gap-3 p-2 hover:bg-gray-100"
          onClick={onEditClick}
        >
          <Edit className="h-4 w-4" />
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          className="text-md flex cursor-pointer gap-3 p-2 hover:bg-gray-100"
          onClick={openEnableModal}
        >
          <Image src={enableDisable} alt="" className="h-4 w-4" />
          <span>Enable</span>
        </DropdownMenuItem>

        <DropdownMenuItem
          className="text-md flex cursor-pointer gap-3 p-2 hover:bg-gray-100"
          onClick={openDisableModal}
        >
          <BanIcon className="h-4 w-4" />
          <span>Disable</span>
        </DropdownMenuItem>
        {showDelete && (
          <DropdownMenuItem
            className="text-md flex cursor-pointer gap-3 p-2 hover:bg-gray-100"
            onClick={openVerifyIdentityModal}
          >
            <BanIcon className="h-4 w-4" />
            <span>Delete</span>
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default AccessZoneTableDropdown;
