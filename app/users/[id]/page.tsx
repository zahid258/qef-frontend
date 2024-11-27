'use client';

import { CustomUser } from '@/auth.config';
import BaseLayout from '@/components/layout/BaseLayout';
import SupervisorUserFullDetails from '@/components/pages/users/supervisor-user-full-details';
import { useTournament } from '@/context/TournamentContext';
import { useGetUserById } from '@/react-query/hooks/users/useGetUserById';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

const SupervisorUserDetailsPage = ({ params }: { params: { id: string } }) => {
  const router = useRouter();
  const { id } = params;

  const { tournamentId, officialFullName } = useTournament();

  const { data: session } = useSession();
  const person = session?.user as CustomUser;
  const token = person?.token;

  const { data } = useGetUserById({
    token,
    userId: id,
    tournamentId: String(tournamentId)
  });

  return (
    <BaseLayout title={officialFullName || 'Tournament Dashboard'}>
      <div className="flex min-h-screen w-full flex-col p-6">
        {data?.user && (
          <SupervisorUserFullDetails
            user={data.user}
            onClose={() => router.back()}
            redirect
            onEditClick={() => router.push(`/users/${id}/edit`)}
          />
        )}
      </div>
    </BaseLayout>
  );
};

export default SupervisorUserDetailsPage;
