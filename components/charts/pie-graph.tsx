import * as React from 'react';
import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import Image from 'next/image';

import { CardContent } from '@/components/ui/card';
import { ChartContainer } from '@/components/ui/chart';
import { chartConfig } from '@/constants/pieChart';
import people from '../../public/people.svg';

interface UserStats {
  all?: number;
  accepted?: number;
  pending?: number;
  collected?: number;
  printed?: number;
  notPrinted?: number;
  rejected?: number;
  disabled?: number;
}

interface PieGraphProps {
  userStats?: UserStats;
}

export const PieGraph: React.FC<PieGraphProps> = ({ userStats }) => {
  const chartData = React.useMemo(() => {
    if (!userStats) return [];

    return [
      {
        name: 'Registered',
        value: userStats.all || 0,
        fill: '#CFA1B0'
      },
      {
        name: 'Accepted',
        value: userStats.accepted || 0,
        fill: '#881439'
      },
      {
        name: 'Pending',
        value: userStats.pending || 0,
        fill: '#360817'
      },
      {
        name: 'Collected',
        value: userStats.collected || 0,
        fill: '#4CAF50'
      },
      {
        name: 'Printed',
        value: userStats.printed || 0,
        fill: '#FF9800'
      },
      {
        name: 'Not Printed',
        value: userStats.notPrinted || 0,
        fill: '#F44336'
      },
      {
        name: 'Rejected',
        value: userStats.rejected || 0,
        fill: '#9C27B0'
      },
      {
        name: 'Disabled',
        value: userStats.disabled || 0,
        fill: '#607D8B'
      }
    ];
  }, [userStats]);

  return (
    <CardContent className="relative flex-1 bg-transparent p-0">
      <ChartContainer
        config={chartConfig}
        className="relative mx-auto aspect-square max-h-[300px] bg-transparent"
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={100}
              paddingAngle={0}
              dataKey="value"
              strokeWidth={5}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value, name) => [`${value}`, `${name}`]}
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #ccc',
                borderRadius: '4px',
                padding: '8px'
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </ChartContainer>
      <div className="pointer-events-none absolute inset-0 z-50 flex items-center justify-center">
        <Image
          src={people}
          alt="Center Image"
          width={80}
          height={80}
          quality={100}
        />
      </div>
    </CardContent>
  );
};
