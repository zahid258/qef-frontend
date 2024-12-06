import { format } from 'date-fns';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import SuperAdmin from '@/public/crown.svg';
import LogOutIcon from '@/public/logout.svg';
import ProfileIcon from '@/public/profile-circle.svg';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { CustomUser } from '@/auth.config';

type HeaderProfileProps = {
  toggleLogoutModal: () => void;
};

const HeaderProfileDropdown = ({ toggleLogoutModal }: HeaderProfileProps) => {
  const router = useRouter();
  const { data: session } = useSession();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const user = session?.user as CustomUser;
  const firstName = user?.first_name;
  const lastName = user?.last_name;
  const role = user?.role;

  const today = new Date();

  const getProfileRoute = () => {
    switch (role) {
      case 'Super Admin':
        return '/super-admin-profile';
      case 'Supervisor':
        return '/supervisor-profile';
      case 'Admin':
        return '/admin-profile';
      default:
        return '';
    }
  };

  return (
    <DropdownMenu open={isMenuOpen} onOpenChange={setIsMenuOpen}>
      <DropdownMenuTrigger asChild>
        <div className="ml-auto flex cursor-pointer justify-center gap-2 self-end">
          <div className="flex flex-col items-end gap-1 text-sm text-gray-600 md:text-center">
            <p>
              {firstName || lastName ? (
                `${firstName || ''} ${lastName || ''} ${role ? `(${role})` : ''}`
              ) : (
                role || 'Guest'
              )}
            </p>
            <p>{format(today, 'MMM dd, yyyy p')}</p>
          </div>
          <ChevronDown className="size-6 text-black" />
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        {role === 'Super Admin' && (
          <DropdownMenuItem onClick={() => router.push('/super-admin')}>
            <Image src={SuperAdmin} alt="Super Admin" className="mr-2 size-5" />
            <span className="text-black">Super Admin Management</span>
          </DropdownMenuItem>
        )}

        {getProfileRoute() && role !== "User" && (
          <DropdownMenuItem onClick={() => router.push(getProfileRoute())}>
            <Image src={ProfileIcon} alt="Profile" className="mr-2 size-5" />
            <span className="text-black">Profile</span>
          </DropdownMenuItem>
        )}

        <DropdownMenuItem onClick={toggleLogoutModal}>
          <Image src={LogOutIcon} alt="Logout" className="mr-2 size-5" />
          <span className="text-black">Logout</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default HeaderProfileDropdown;
