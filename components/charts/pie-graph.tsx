import * as React from 'react';
import { Pie, PieChart } from 'recharts';
import Image from 'next/image';

import { CardContent } from '@/components/ui/card';
import { ChartContainer } from '@/components/ui/chart';
import { chartConfig, chartData } from '@/constants/pieChart';
import people from '../../public/people.svg';

export const PieGraph = () => {
  return (
    <CardContent className="relative flex-1 bg-transparent p-0">
      <ChartContainer
        config={chartConfig}
        className="relative mx-auto aspect-square max-h-[300px] bg-transparent"
      >
        <PieChart className="">
          <Pie
            data={chartData}
            dataKey="visitors"
            nameKey="browser"
            innerRadius={70}
            strokeWidth={5}
          />
        </PieChart>
      </ChartContainer>
      <div className="pointer-events-none absolute inset-0  z-50 flex items-center justify-center">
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
