import Link from 'next/link';
import React from 'react';
import { PieGraph } from '@/components/charts/pie-graph';
import { cssSmallText } from '@/utils/CSS.util';

interface UserStats {
  all: number;
  accepted: number;
  pending: number;
  rejected: number;
  disabled: number; 
  collected: number;
  printed: number;
  notPrinted: number;
}

interface DashboardUsersCardProps {
  userStats: UserStats;
}

const DashboardUsersCard: React.FC<DashboardUsersCardProps> = ({
  userStats
}) => {
  return (
    <Link href="/dashboard/users" className="col-span-1 md:col-span-7">
      <div className="relative flex flex-col justify-between gap-2 overflow-hidden rounded-xl bg-gray-100 p-4 text-black">
        <span className={cssSmallText}>People</span>
        <PieGraph userStats={userStats} />

        <div className="flex flex-wrap justify-center gap-3">
          {/* Total User In Tournament */}
          <div className="flex justify-start gap-3">
            <div className="h-[10px] w-[10px] rounded-full bg-[#CFA1B0]" />
            <span className="text-[10px]">Registered ({userStats?.all})</span>
          </div>
          {/* Accepted */}
          <div className="flex justify-start gap-3">
            <div className="h-[10px] w-[10px] rounded-full bg-[#881439]" />
            <span className="text-[10px]">
              Accepted ({userStats?.accepted})
            </span>
          </div>
          {/* Pending */}
          <div className="flex justify-start gap-3">
            <div className="h-[10px] w-[10px] rounded-full bg-[#360817]" />
            <span className="text-[10px]">Pending ({userStats?.pending})</span>
          </div>
          {/* Rejected */}
          <div className="flex justify-start gap-3">
            <div className="h-[10px] w-[10px] rounded-full bg-[#9C27B0]" />
            <span className="text-[10px]">
              Rejected ({userStats?.rejected})
            </span>
          </div>
          {/* Disabled */}
          <div className="flex justify-start gap-3">
            <div className="h-[10px] w-[10px] rounded-full bg-[#607D8B]" />
            <span className="text-[10px]">
              Disabled ({userStats?.disabled})
            </span>
          </div>
          {/* Collected */}
          <div className="flex justify-start gap-3">
            <div className="h-[10px] w-[10px] rounded-full bg-[#4CAF50]" />
            <span className="text-[10px]">
              Collected ({userStats?.collected})
            </span>
          </div>
          {/* Printed */}
          <div className="flex justify-start gap-3">
            <div className="h-[10px] w-[10px] rounded-full bg-[#FF9800]" />
            <span className="text-[10px]">Printed ({userStats?.printed})</span>
          </div>
          {/* Not Printed */}
          <div className="flex justify-start gap-3">
            <div className="h-[10px] w-[10px] rounded-full bg-[#F44336]" />
            <span className="text-[10px]">
              Not Printed ({userStats?.notPrinted})
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default DashboardUsersCard;
