import { useState } from 'react';
import Image from 'next/image';
import { Trash } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import enableDisable from '@/public/enable-Disable.svg';
import ThreeDot from '@/components/ui/ThreeDot';
import Edit from '@/public/edit.svg';
import Disable from '@/public/lock-slash.svg';

type Props = {
  status: string;
  openVerifyIdentityModal: () => void;
  onEditClick: () => void;
  handleDisableUser: () => void;
  handleDisableAdmin: () => void;
};

const UsersTableDropdown = ({
  status,
  openVerifyIdentityModal,
  onEditClick,
  handleDisableUser,
  handleDisableAdmin
}: Props) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
      <DropdownMenuTrigger className="outline-none">
        <ThreeDot />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={openVerifyIdentityModal}>
          <Trash className="h-4 w-4" />
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onEditClick}>
          <Image src={Edit} alt="Edit" className="h-4 w-4" />
          <span>Edit</span>
        </DropdownMenuItem>

        {status === 'approved' ? (
          <DropdownMenuItem onClick={handleDisableUser}>
            <Image src={Disable} alt="Disable" className="h-4 w-4" />
            <span>Disable</span>
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem onClick={handleDisableAdmin}>
            <Image src={enableDisable} alt="" className="h-4 w-4" />
            <span>Enable</span>
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UsersTableDropdown;
