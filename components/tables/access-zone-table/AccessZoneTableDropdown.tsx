import { useState } from 'react';
import { BanIcon, Edit, Delete } from 'lucide-react';
import Image from 'next/image';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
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
  zone: any;
};

const AccessZoneTableDropdown = ({
  showDelete,
  onEditClick,
  openEnableModal,
  openDisableModal,
  openVerifyIdentityModal,
  zone
}: Props) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  return (
    <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
      <DropdownMenuTrigger className="outline-none">
        <ThreeDot />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={onEditClick}>
          <Edit className="h-4 w-4" />
          <span>Edit</span>
        </DropdownMenuItem>
        {zone?.status != 'active' && (
          <DropdownMenuItem onClick={openEnableModal}>
            <Image src={enableDisable} alt="" className="h-4 w-4" />
            <span>Enable</span>
          </DropdownMenuItem>
        )}

        {zone?.status != 'in-active' && (
          <DropdownMenuItem onClick={openDisableModal}>
            <BanIcon className="h-4 w-4" />
            <span>Disable</span>
          </DropdownMenuItem>
        )}
        {showDelete && (
          <DropdownMenuItem onClick={openVerifyIdentityModal}>
            <Delete className="h-4 w-4" />
            <span>Delete</span>
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default AccessZoneTableDropdown;
