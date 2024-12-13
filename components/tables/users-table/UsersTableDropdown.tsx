import { Trash } from 'lucide-react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { useState } from 'react';
import { CustomUser } from '@/auth.config';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import ThreeDot from '@/components/ui/ThreeDot';
import cardRemove from '@/public/card-remove.svg';
import cardTick from '@/public/card-tick.svg';
import Edit from '@/public/edit.svg';
import enableDisable from '@/public/enable-Disable.svg';
import Disable from '@/public/lock-slash.svg';

type Props = {
  status: string;
  collected: boolean;
  openVerifyIdentityModal: () => void;
  onEditClick: () => void;
  handleDisableUser: () => void;
  handleDisableAdmin: () => void;
};

const UsersTableDropdown = ({
  collected,
  status,
  openVerifyIdentityModal,
  onEditClick,
  handleDisableUser,
  handleDisableAdmin
}: Props) => {
  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const role = user?.role;

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
      <DropdownMenuTrigger className="outline-none">
        <ThreeDot />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        {(role === 'Super Admin' || role === 'Admin') &&
          (!collected ? (
            <DropdownMenuItem >
              <Image src={cardTick} alt="Preview Badge" className="h-5 w-5" />
              <span>Badge Collected</span>
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem >
              <Image src={cardRemove} alt="Preview Badge" className="h-5 w-5" />
              <span>Badge Not Collected</span>
            </DropdownMenuItem>
          ))}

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
