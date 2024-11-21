export const staticTournaments = [
  {
    id: 1,
    name: 'Longines League of Nations - Barcelona',
    startDate: 'Oct 03, 2024',
    endDate: 'Oct 06, 2024',
    location: 'Barcelona, Spain',
    status: 'active',
    users: [
      {
        id: 1,
        name: 'Zain',
        email: 'zain@example.com',
        status: 1,
        bedgeStatus: 1
      },
      {
        id: 2,

        name: 'Hussain',
        email: 'hussain@example.com',
        status: 1,
        bedgeStatus: 0
      }
    ]
  },
  {
    id: 2,
    name: 'CHI AL SHAQAB Presented by Longines',
    startDate: 'Sep 30, 2024',
    endDate: 'Oct 03, 2024',
    location: 'Doha, Qatar',
    status: 'inactive',
    users: [
      {
        id: 1,
        name: 'Zain',
        email: 'zain@example.com',
        status: 1,
        bedgeStatus: 1
      },
      {
        id: 2,
        name: 'Hussain',
        email: 'hussain@example.com',
        status: 1,
        bedgeStatus: 1
      }
    ]
  },
  {
    id: 3,
    name: 'Equestrian - Paralympic Games Paris 2024',
    startDate: 'Sep 29, 2024',
    endDate: 'Oct 02, 2024',
    location: 'Paris, France',
    status: 'active',
    users: [
      {
        id: 1,
        name: 'Zain',
        email: 'zain@example.com',
        status: 1,
        bedgeStatus: 1
      },
      {
        id: 2,
        name: 'Hussain',
        email: 'hussain@example.com',
        status: 1,
        bedgeStatus: 1
      }
    ]
  },
  {
    id: 4,
    name: 'Longines League of Nations - Florida',
    startDate: 'Mar 19, 2024',
    endDate: 'Mar 23, 2024',
    location: 'Florida, USA',
    status: 'inactive',
    users: [
      {
        id: 1,
        name: 'Zain',
        email: 'zain@example.com',
        status: 1,
        bedgeStatus: 1
      },
      {
        id: 2,
        name: 'Hussain',
        email: 'hussain@example.com',
        status: 1,
        bedgeStatus: 1
      }
    ]
  },
  {
    id: 5,
    name: 'Longines League of Nations - Abu Dhabi',
    startDate: 'Feb 08, 2024',
    endDate: 'Feb 11, 2024',
    location: 'Abu Dhabi, UAE',
    status: 'inactive',
    users: [
      {
        id: 1,
        name: 'Zain',
        email: 'zain@example.com',
        status: 1,
        bedgeStatus: 1
      },
      {
        id: 2,
        name: 'Hussain',
        email: 'hussain@example.com',
        status: 1,
        bedgeStatus: 0
      }
    ]
  }
];
export const demoData = [
  {
    id: 1,
    parent_id: 1,
    name: 'Zain',
    email: 'zain@example.com',
    status: 1,
    badgeStatus: 1,
    first_name: 'Example',
    last_name: 'User',
    profileImage: '/default-avatar.png',
    roleCategoryId: '',
    roleCategory: 'Al Jazeera',
    subRoleCategoryId: '',
    subRoleCategory: 'Local News',
    printStatus: true,
    printCount: 8,
    collected: true,
    phoneNumber: '+12345678910',
    passportNumber: 'QID123456',
    nationality: 'Country',
    gender: 'Male',
    supervisor: 'Supervisor Name',
    affiliation: 'Company Name',
    designation: 'Designation',
    userId: '', // Replace with dynamic value if needed
    regNumber: '',
    firstName: '',
    lastName: '',
    roleCategoryName: '',
    subRoleName: '',
    badge: {} as any,
    createdAt: new Date()
  },
  {
    id: 2,
    parent_id: 1,
    name: 'Ali',
    email: 'ali@example.com',
    status: 3,
    badgeStatus: 2,
    first_name: 'Example',
    last_name: 'User',
    profileImage: '/default-avatar.png',
    roleCategoryId: '',
    roleCategory: 'Al Jazeera',
    subRoleCategoryId: '',
    subRoleCategory: 'Local News',
    printStatus: true,
    printCount: 8,
    collected: true,
    phoneNumber: '+123456789',
    passportNumber: 'QID123456',
    nationality: 'Country',
    gender: 'Male',
    supervisor: 'Supervisor Name',
    affiliation: 'Company Name',
    designation: 'Designation',
    userId: '', // Replace with dynamic value if needed
    regNumber: '',
    firstName: '',
    lastName: '',
    roleCategoryName: '',
    subRoleName: '',
    badge: {} as any,
    createdAt: new Date()
  },
  {
    id: 3,
    parent_id: 1,
    name: 'Sara',
    email: 'sara@example.com',
    status: 4,
    badgeStatus: 0,
    first_name: 'Example',
    last_name: 'User',
    profileImage: '/default-avatar.png',
    roleCategoryId: '',
    roleCategory: 'Al Jazeera',
    subRoleCategoryId: '',
    subRoleCategory: 'Local News',
    printStatus: true,
    printCount: 8,
    collected: true,
    phoneNumber: '+123456789',
    passportNumber: 'QID123456',
    nationality: 'Country',
    gender: 'Male',
    supervisor: 'Supervisor Name',
    affiliation: 'Company Name',
    designation: 'Designation',
    userId: '', // Replace with dynamic value if needed
    regNumber: '',
    firstName: '',
    lastName: '',
    roleCategoryName: '',
    subRoleName: '',
    badge: {} as any,
    createdAt: new Date()
  },
  {
    id: 4,
    parent_id: 1,
    name: 'Aisha',
    email: 'aisha@example.com',
    status: 2,
    badgeStatus: 3,
    first_name: 'Example',
    last_name: 'User',
    profileImage: '/default-avatar.png',
    roleCategoryId: '',
    roleCategory: 'Al Jazeera',
    subRoleCategoryId: '',
    subRoleCategory: 'Local News',
    printStatus: true,
    printCount: 8,
    collected: true,
    phoneNumber: '+123456789',
    passportNumber: 'QID123456',
    nationality: 'Country',
    gender: 'Male',
    supervisor: 'Supervisor Name',
    affiliation: 'Company Name',
    designation: 'Designation',
    userId: '', // Replace with dynamic value if needed
    regNumber: '',
    firstName: '',
    lastName: '',
    roleCategoryName: '',
    subRoleName: '',
    badge: {} as any,
    createdAt: new Date()
  },
  {
    id: 5,
    parent_id: 1,
    name: 'Ahmed',
    email: 'ahmed@example.com',
    status: 0,
    badgeStatus: 1,
    first_name: 'Example',
    last_name: 'User',
    profileImage: '/default-avatar.png',
    roleCategoryId: '',
    roleCategory: 'Al Jazeera',
    subRoleCategoryId: '',
    subRoleCategory: 'Local News',
    printStatus: true,
    printCount: 8,
    collected: true,
    phoneNumber: '+123456789',
    passportNumber: 'QID123456',
    nationality: 'Country',
    gender: 'Male',
    supervisor: 'Supervisor Name',
    affiliation: 'Company Name',
    designation: 'Designation',
    userId: '', // Replace with dynamic value if needed
    regNumber: '',
    firstName: '',
    lastName: '',
    roleCategoryName: '',
    subRoleName: '',
    badge: {} as any,
    createdAt: new Date()
  }
];
