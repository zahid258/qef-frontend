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
    icon: 'home',
    label: 'Home'
  },
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: 'dashboard',
    label: 'Dashboard'
  },
  {
    title: 'Access Zones',
    href: '/dashboard/access-zones',
    icon: 'user',
    label: 'user'
  },
  {
    title: 'Role Categories',
    href: '/dashboard/role-categories',
    icon: 'employee',
    label: 'employee'
  },
  {
    title: 'Rider Settings',
    href: '/',
    icon: 'profile',
    label: 'profile',
    disabled: true
  },
  {
    title: 'Users',
    href: '/',
    icon: 'kanban',
    label: 'kanban',
    disabled: true
  },
  {
    title: 'Badge Confirmation',
    href: '/',
    icon: 'login',
    label: 'login',
    disabled: true
  },
  {
    title: 'Registration Requests',
    href: '/',
    icon: 'login',
    label: 'login',
    disabled: true
  }
];

export const bottomNavItems: NavItem[] = [
  {
    title: 'Admin Management',
    href: '/dashboard/admin',
    icon: 'key',
    label: 'admin'
  },
  {
    title: 'Communications',
    href: '/',
    icon: 'login',
    label: 'login',
    disabled: true
  },
  {
    title: 'Activity Logs',
    href: '/',
    icon: 'login',
    label: 'login',
    disabled: true
  }
];
