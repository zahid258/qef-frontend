'use client';
import { CustomUser } from '@/auth.config';
import { PieGraph } from '@/components/charts/pie-graph';
import PageContainer from '@/components/layout/page-container';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import {
  International,
  Local,
  Medic,
  Restaurants,
  Security,
  Tournament,
  VIP
} from '@/constants/dashboard';
import { useTournament } from '@/context/TournamentContext';
import { useGetAccessZones } from '@/react-query/hooks/accessZone/useGetAccessZonesForTournament';
import { useGetRoleCategories } from '@/react-query/hooks/roleCategories/useAllRoleCategories';
import { useGetTournamentById } from '@/react-query/hooks/tournament/useGetTournamentById';
import { calculateDateRange } from '@/utils/dateRange';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import copyIcon from '../../public/icons/copy.svg';

export default function Page() {
  const [activeCategory, setActiveCategory] = useState('Medic');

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

  const { data, isLoading, isError, error } = useGetTournamentById(Number(id));

  const dateRange = data?.tournament
    ? calculateDateRange(data.tournament.start_date, data.tournament.end_date)
    : 'Loading...';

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
      <div className="space-2 relative z-10 flex w-full flex-col gap-4 rounded-lg">
        <div className="flex w-full gap-4">
          <Card className="flex w-full min-w-[50%] max-w-[650px] flex-col rounded-xl bg-gray-100">
            <CardHeader className="flex flex-col">
              <div className="flex items-center justify-between">
                <span className="text-xs font-normal uppercase text-black">
                  General Information
                </span>
                <Image src={copyIcon} alt="" width={20} height={20} />
              </div>
              <CardTitle className="min-h-[40px] text-[40px] font-normal leading-tight sm:text-[32px] md:text-[36px] lg:text-[40px] xl:text-[40px] 2xl:text-[40px]">
                {data?.tournament.official_full_name}
              </CardTitle>
              <div className="flex justify-start gap-x-3 gap-y-1 text-black">
                <i>{dateRange}</i>
                <i>{data?.tournament.location}</i>
              </div>
              <li className="list-disc text-[#3EAA9C]">
                {data?.tournament.status}
              </li>
            </CardHeader>
          </Card>

          <div className="flex w-1/2 gap-4">
            <div className="flex w-full max-w-[278px] flex-col gap-4">
              {cardData.map((card, index) => (
                <Link key={index} href={card.link}>
                  <Card className="flex w-full max-w-[278px] flex-col gap-1 rounded-xl bg-gray-100">
                    <CardHeader className="flex flex-col">
                      <span className="text-xs font-light uppercase text-black">
                        {card.title}
                      </span>
                      <CardTitle className="flex items-center justify-center gap-3 text-[64px] font-normal">
                        <span className="leading-[55px]">{card.value}</span>
                        <span className="text-base tracking-normal">
                          {card.description}
                        </span>
                      </CardTitle>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
            <Link href="/dashboard/users">
              <div className="relative flex w-full max-w-[278px] flex-col justify-between gap-2 rounded-xl  bg-gray-100  p-4 text-black">
                <span className="font-light">USERS</span>
                <PieGraph />

                <div className="flex justify-center gap-3">
                  <div className="flex justify-start gap-3">
                    <div className="h-[10px] w-[10px] rounded-full bg-[#CFA1B0]"></div>
                    <span className="text-[10px]">Registered</span>
                  </div>
                  <div className="flex justify-start gap-3">
                    <div className="h-[10px] w-[10px] rounded-full bg-[#881439]"></div>
                    <span className="text-[10px]">Accepted</span>
                  </div>
                  <div className="flex justify-start gap-3">
                    <div className="h-[10px] w-[10px] rounded-full bg-[#360817]"></div>
                    <span className="text-[10px]">Pending</span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
        <div className="gapy flex w-full flex-col justify-between gap-4 rounded-xl bg-gray-100 p-4 text-black">
          <span className="font-light">Users in Role Categories</span>
          <div className="  flex h-[450px] w-full justify-between gap-4">
            <div className=" selectscroll flex w-full max-w-[366px] flex-col gap-4 overflow-y-auto rounded-[8px] bg-gray-200  p-4">
              {roleCategories?.data.map((item, index) => (
                <div
                  key={index}
                  onClick={() => setActiveCategory(item.eng_name)}
                  className={` ${
                    activeCategory === item.eng_name
                      ? 'bg-gray-300'
                      : 'bg-gray-100'
                  } w-full cursor-pointer gap-2.5 rounded-[8px] p-4`}
                >
                  <span>{item.eng_name}</span>
                </div>
              ))}
            </div>
            <div className="flex w-full max-w-[747px] flex-col gap-4 rounded-[8px] bg-gray-200 p-4">
              {activeCategory === 'Medic'
                ? Medic.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))
                : activeCategory === 'Tournament Organizer'
                ? Tournament.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))
                : activeCategory === 'Local news'
                ? Local.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))
                : activeCategory === 'International News'
                ? International.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))
                : activeCategory === 'Restaurants'
                ? Restaurants.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))
                : activeCategory === 'VIP'
                ? VIP.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))
                : activeCategory === 'Security'
                ? Security.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))
                : Medic.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))}
            </div>
            {/* <div className="flex w-full max-w-[747px] flex-col gap-4 rounded-[8px] bg-gray-200 p-4">
              {activeCategory === 'Madic'
                ? Madic.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))
                : activeCategory === 'Tournament Organizer'
                ? Tournament.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))
                : activeCategory === 'Local news'
                ? Local.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))
                : activeCategory === 'International News'
                ? International.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))
                : activeCategory === 'Restaurants'
                ? Restaurants.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))
                : activeCategory === 'VIP'
                ? VIP.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))
                : activeCategory === 'Security'
                ? Security.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))
                : Madic.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))}
            </div>
            {/* <div className="flex w-full max-w-[747px] flex-col gap-4 rounded-[8px] bg-gray-200 p-4">
              {activeCategory === 'Madic'
                ? Madic.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))
                : activeCategory === 'Tournament Organizer'
                ? Tournament.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))
                : activeCategory === 'Local news'
                ? Local.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))
                : activeCategory === 'International News'
                ? International.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))
                : activeCategory === 'Restaurants'
                ? Restaurants.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))
                : activeCategory === 'VIP'
                ? VIP.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))
                : activeCategory === 'Security'
                ? Security.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-3"
                    >
                      <p className="text-center text-[14px]">
                        {stat.label.split(' ')[0]} <br />{' '}
                        {stat.label.split(' ')[1]}
                      </p>
                      <div
                        className={`flex ${stat.height} p-4 ${stat.bgColor} items-center justify-center ${stat.maxWidth} w-full rounded-xl`}
                      >
                        <span className={`text-[32px] ${stat.textColor}`}>
                          {stat.value}
                        </span>
                      </div>
                    </div>
                  ))
                : null}
            </div> */}
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
