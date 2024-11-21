import dashboardIcon from '@/public/sidebar/dashboard.svg';
import documentTextIcon from '@/public/sidebar/document-text.svg';
import historyIcon from '@/public/sidebar/history.svg';
import homeIcon from '@/public/sidebar/home-2.svg';
import horseshoeIcon from '@/public/sidebar/horseshoe.svg';
import locationIcon from '@/public/sidebar/location.svg';
import messageTextIcon from '@/public/sidebar/message-text.svg';
import peopleIcon from '@/public/sidebar/people.svg';
import personalcardIcon from '@/public/sidebar/personalcard.svg';
import securityUserIcon from '@/public/sidebar/security-user.svg';
import shieldSecurityIcon from '@/public/sidebar/shield-security.svg';
import notificationIcon from '@/public/sidebar/notification.svg';
import { NavItem } from '@/types';

export type User = {
  id: number;
  name: string;
  company: string;
  role: string;
  verified: boolean;
  status: string;
};
export const users: User[] = [
  {
    id: 1,
    name: 'Candice Schiner',
    company: 'Dell',
    role: 'Frontend Developer',
    verified: false,
    status: 'Active'
  },
  {
    id: 2,
    name: 'John Doe',
    company: 'TechCorp',
    role: 'Backend Developer',
    verified: true,
    status: 'Active'
  },
  {
    id: 3,
    name: 'Alice Johnson',
    company: 'WebTech',
    role: 'UI Designer',
    verified: true,
    status: 'Active'
  },
  {
    id: 4,
    name: 'David Smith',
    company: 'Innovate Inc.',
    role: 'Fullstack Developer',
    verified: false,
    status: 'Inactive'
  },
  {
    id: 5,
    name: 'Emma Wilson',
    company: 'TechGuru',
    role: 'Product Manager',
    verified: true,
    status: 'Active'
  },
  {
    id: 6,
    name: 'James Brown',
    company: 'CodeGenius',
    role: 'QA Engineer',
    verified: false,
    status: 'Active'
  },
  {
    id: 7,
    name: 'Laura White',
    company: 'SoftWorks',
    role: 'UX Designer',
    verified: true,
    status: 'Active'
  },
  {
    id: 8,
    name: 'Michael Lee',
    company: 'DevCraft',
    role: 'DevOps Engineer',
    verified: false,
    status: 'Active'
  },
  {
    id: 9,
    name: 'Olivia Green',
    company: 'WebSolutions',
    role: 'Frontend Developer',
    verified: true,
    status: 'Active'
  },
  {
    id: 10,
    name: 'Robert Taylor',
    company: 'DataTech',
    role: 'Data Analyst',
    verified: false,
    status: 'Active'
  }
];

export type Employee = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  gender: string;
  date_of_birth: string;
  street: string;
  city: string;
  state: string;
  country: string;
  zipcode: string;
  longitude?: number;
  latitude?: number;
  job: string;
  profile_picture?: string | null;
};

export const navItems: NavItem[] = [
  {
    title: 'Home',
    href: '/portal',
    icon: homeIcon,
    label: 'Home'
  },
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: dashboardIcon,
    label: 'Dashboard',
    requiredPermissions: ['View Dashboard']
  },
  {
    title: 'Access Zones',
    href: '/dashboard/access-zones',
    icon: locationIcon,
    label: 'Access Zones',
    requiredPermissions: ['View Access Zone']
  },
  {
    title: 'Role Categories',
    href: '/dashboard/role-categories',
    icon: securityUserIcon,
    label: 'Role Categories',
    requiredPermissions: ['View Role Categories']
  },
  {
    title: 'Users',
    href: '/dashboard/users',
    icon: peopleIcon,
    label: 'Users',
    requiredPermissions: ['View Users', 'Manage Users']
  },
  {
    title: 'Badge Configuration',
    href: '/dashboard/badges',
    icon: personalcardIcon,
    label: 'Badge Configuration',
    requiredPermissions: ['View Badges']
  },
  {
    title: 'Generated Reports',
    href: '/dashboard/reports',
    icon: documentTextIcon,
    label: 'Reports',
    requiredPermissions: ['All Permissions']
  }
];

export const bottomNavItems: NavItem[] = [
  {
    title: 'Admin Management',
    href: '/dashboard/admin',
    icon: shieldSecurityIcon,
    label: 'Admin Management',
    requiredPermissions: ['Manage Admins']
  },
  {
    title: 'Communications',
    href: '/',
    icon: messageTextIcon,
    label: 'Communications',
    requiredPermissions: ['View Communications'],
    disabled: true
  },
  {
    title: 'Activity Logs',
    href: '/',
    icon: historyIcon,
    label: 'Activity Logs',
    requiredPermissions: ['View Logs'],
    disabled: true
  }
];
