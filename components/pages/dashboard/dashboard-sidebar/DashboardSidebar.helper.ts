import dashboardIcon from '@/public/sidebar/dashboard.svg';
import documentTextIcon from '@/public/sidebar/document-text.svg';
import historyIcon from '@/public/sidebar/history.svg';
import homeIcon from '@/public/sidebar/home-2.svg';
import locationIcon from '@/public/sidebar/location.svg';
import messageTextIcon from '@/public/sidebar/message-text.svg';
import notificationIcon from '@/public/sidebar/notification.svg';
import peopleIcon from '@/public/sidebar/people.svg';
import personalcardIcon from '@/public/sidebar/personalcard.svg';
import SupervisorProfile from '@/public/sidebar/profile.svg';
import securityUserIcon from '@/public/sidebar/security-user.svg';
import shieldSecurityIcon from '@/public/sidebar/shield-security.svg';
import { NavItem } from '@/types';

export const dashboardFirstMenuItems: NavItem[] = [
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
    title: 'People',
    href: '/dashboard/users',
    icon: peopleIcon,
    label: 'People',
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
    title: 'Individual Requests',
    href: '/dashboard/user-requests',
    icon: notificationIcon,
    label: 'Individual Requests',
    requiredPermissions: ['View Users', 'Manage Users']
  },
  {
    title: 'Generated Reports',
    href: '/dashboard/reports',
    icon: documentTextIcon,
    label: 'Reports',
    requiredPermissions: ['All Permissions']
  }
];

export const dashboardSecondMenuItems: NavItem[] = [
  {
    title: 'Supervisor Management',
    href: '/dashboard/supervisor',
    icon: SupervisorProfile,
    label: 'Supervisor Management',
    requiredPermissions: ['View Supervisor']
  },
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
    href: '/dashboard/activity-logs',
    icon: historyIcon,
    label: 'Activity Logs',
    requiredPermissions: ['View Logs'],
    disabled: false
  }
];
