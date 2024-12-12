export const generalInfo = {
  title: 'CHI AL SHAQAB Presented by Longines',
  dateRange: 'Sep 01 - Sep 14, 2024',
  location: 'Doha, Qatar',
  status: 'Active'
};

export const cardData = [
  {
    title: 'Access Zone',
    value: 14,
    description: 'in total',
    link: '/dashboard/access-zones'
  },
  {
    title: 'Role Categories',
    value: 37,
    description: 'in total',
    link: '/dashboard/role-categories'
  }
];
const createData = (
  registered: number,
  pending: number,
  accepted: number,
  printed: number
) => [
  {
    label: 'Registered People',
    value: registered,
    bgColor: 'bg-darkmaroon',
    textColor: 'text-white',
    height: 'h-[99px]',
    maxWidth: 'max-w-[512px]'
  },
  {
    label: 'Pending People',
    value: pending,
    bgColor: 'bg-maroon',
    textColor: 'text-white',
    height: 'h-[75px]',
    maxWidth: 'max-w-[384px]'
  },
  {
    label: 'Accepted People',
    value: accepted,
    bgColor: 'bg-lightmaroon',
    textColor: 'text-black',
    height: 'h-[99px]',
    maxWidth: 'max-w-[256px]'
  },
  {
    label: 'Badges Printed',
    value: printed,
    bgColor: 'bg-extralightmaroon',
    textColor: 'text-black',
    height: 'h-[99px]',
    maxWidth: 'max-w-[128px]'
  }
];

export const Medic = createData(32, 27, 32, 8);
export const Tournament = createData(42, 38, 33, 2);
export const Local = createData(52, 45, 22, 8);
export const International = createData(46, 38, 33, 5);
export const Restaurants = createData(45, 38, 31, 15);
export const VIP = createData(37, 32, 23, 10);
export const Security = createData(43, 30, 33, 5);
export const categories = [
  'Medic',
  'Tournament Organizer',
  'Local news',
  'International News',
  'Restaurants',
  'VIP',
  'Security'
];
