'use client';

import { Key } from 'readline';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useTournament } from '@/context/TournamentContext';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import { useGetUserById } from '@/react-query/hooks/users/useGetUserById';
import { CustomUser } from '@/auth.config';
import UserFullDetails from '@/components/pages/users/user-full-details';

const UserFullDetailsPage = ({ params }: { params: { userId: string } }) => {
  const router = useRouter();
  const { userId } = params;

  const { tournamentId } = useTournament();

  const { data: session } = useSession();
  const person = session?.user as CustomUser;
  const token = person?.token;

  const { data } = useGetUserById({
    token,
    userId: userId,
    tournamentId: String(tournamentId)
  });

  const dummyUser: IUser = {
    id: userId,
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
    email: 'example@domain.com',
    phoneNumber: '+123456789',
    passportNumber: 'QID123456',
    nationality: 'Country',
    gender: 'Male',
    supervisor: 'Supervisor Name',
    affiliation: 'Company Name',
    designation: 'Designation',
    name: '',
    status: 'Active',
    rejectedReason: '',
    userId: userId as Key,
    regNumber: '',
    firstName: '',
    lastName: '',
    arbFirstName: '',
    arbLastName: '',
    roleCategoryName: '',
    subRoleName: '',
    badge: {} as any,
    hasProtectedAccess: false,
    createdAt: new Date(),
    qid: '00123456789',
    comment: '',
    feiNumber: 'ABCD12345'
  };

  const user = data?.user || dummyUser;

  return (
    <UserFullDetails
      redirect={true}
      user={user as IUser}
      onClose={() => router.back()}
      onEditClick={() => {}}
    />
  );
};

export default UserFullDetailsPage;
