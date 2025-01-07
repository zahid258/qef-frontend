'use client';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CustomUser } from '@/auth.config';
import PageContainer from '@/components/layout/page-container';
import { useTournament } from '@/context/TournamentContext';
import { useGetAccessZones } from '@/react-query/hooks/accessZone/useGetAccessZonesForTournament';
import { useGetRoleCategories } from '@/react-query/hooks/roleCategories/useAllRoleCategories';
import { useGetAllUsersStats } from '@/react-query/hooks/roleCategories/useAllUserstats';
import DashboardUsersCard from '@/components/pages/dashboard/DashboardUsersCard';
import DashboardGeneralInfoCard from '@/components/pages/dashboard/DashboardGeneralInfoCard';
import DashboardRolesCard from '@/components/pages/dashboard/DashboardRolesCard';
import { cssSmallText } from '@/utils/CSS.util';

export default function Page() {
  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const { tournamentId: id } = useTournament();

  const { data: accessZones } = useGetAccessZones({
    tournamentId: String(id),
    token
  });

  const { data: roleCategories } = useGetRoleCategories({
    token,
    tournamentId: String(id)
  });

  const { data: AllUserRole } = useGetAllUsersStats({
    token,
    tournamentId: String(id)
  });

  const [userStats, setUserStats] = useState({
    all: 0,
    pending: 0,
    accepted: 0
  });

  useEffect(() => {
    if (AllUserRole?.data && Array.isArray(AllUserRole.data)) {
      if (AllUserRole.data.length >= 1) {
        let count = 0;
        const _stats = { all: 0, pending: 0, accepted: 0 };

        for (const row of AllUserRole.data) {
          // Safely check row properties
          if (row?.status === 'pending' && row?.total_count) {
            _stats.pending += parseInt(row.total_count, 10);
          }

          if (row?.status === 'approved' && row?.total_count) {
            _stats.accepted += parseInt(row.total_count, 10);
          }

          if (row?.total_count) {
            count += parseInt(row.total_count, 10);
          }
        }

        _stats.all = count;
        setUserStats(_stats);
      }
    }
  }, [AllUserRole]);

  const cardData = [
    {
      title: 'Access Zone',
      value: accessZones?.accessZones.length || 0,
      description: 'in total',
      link: '/dashboard/access-zones'
    },
    {
      title: 'Role Categories',
      value: roleCategories?.data.length || 0,
      description: 'in total',
      link: '/dashboard/role-categories'
    }
  ];

  return (
    <PageContainer scrollable={false}>
      <div className="flex w-full flex-col gap-4">
        {/* ROW 1 */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Section 1 General Information */}
          {id && <DashboardGeneralInfoCard id={id} token={token} />}

          {/* Section 2 */}
          <div className="col-span-1 gap-4 sm:col-span-12 lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
              {/* Section 2 - Sub 1 - Access Zone / Role Categories */}
              <div className="col-span-1 text-black flex h-full flex-col gap-4 md:col-span-5">
                {cardData.map((card, index) => (
                  <Link
                    key={index}
                    href={card.link}
                    className="h-full rounded-xl bg-gray-100 p-4"
                  >
                    <span className={cssSmallText}>{card.title}</span>

                    <div className="mt-5 flex items-center justify-center text-[64px] font-normal">
                      <span className="leading-[55px]">{card.value}</span>
                      <span className="text-base font-light tracking-normal">
                        &nbsp; {card.description}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Section 2 - Sub 2 -  Users Chart */}
              <DashboardUsersCard userStats={userStats} />
            </div>
          </div>
        </div>

        {/* ROW 2 */}
        <DashboardRolesCard token={token} roleCategories={roleCategories} />
      </div>
    </PageContainer>
  );
}
