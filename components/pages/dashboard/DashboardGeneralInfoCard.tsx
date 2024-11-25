import React from 'react';
import Image from 'next/image';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetTournamentById } from '@/react-query/hooks/tournament/useGetTournamentById';
import { calculateDateRange } from '@/utils/dateRange';
import { cssSmallText } from '@/utils/CSS.util';
import copyIcon from '../../../public/icons/copy.svg';

interface DashboardGeneralInfoCardProps {
  id?: string | number;
  token: string;
}

const DashboardGeneralInfoCard: React.FC<DashboardGeneralInfoCardProps> = ({
  id,
  token
}) => {
  const { data } = useGetTournamentById(Number(id), token);

  const dateRange = data?.tournament
    ? calculateDateRange(data.tournament.start_date, data.tournament.end_date)
    : 'Loading...';

  return (
    <Card className="col-span-1 rounded-xl bg-gray-100 sm:col-span-12 lg:col-span-6">
      <CardHeader className="flex flex-col">
        <div className="flex items-center justify-between">
          <span className={cssSmallText}>General Information</span>
          <Image src={copyIcon} alt="" width={20} height={20} />
        </div>
        <CardTitle className="min-h-[40px] text-[40px] font-normal leading-tight sm:text-[32px] md:text-[36px] lg:text-[40px] xl:text-[40px] 2xl:text-[40px]">
          {data?.tournament.official_full_name}
        </CardTitle>
        <div className="flex justify-start gap-x-3 gap-y-1 text-black">
          <i>{dateRange}</i>
          <i>{data?.tournament.location}</i>
        </div>
        <li className="list-disc text-[#3EAA9C]">{data?.tournament.status}</li>
      </CardHeader>
    </Card>
  );
};

export default DashboardGeneralInfoCard;
