import { ChartConfig } from '@/components/ui/chart';

export const chartData = [
  { browser: 'accepted', visitors: 180, fill: '#881439' },
  { browser: 'pending', visitors: 144, fill: '#360817' },
  { browser: 'registered', visitors: 240, fill: '#CFA1B0' }
];

export const chartConfig = {
  visitors: {
    label: 'Visitors'
  },
  chrome: {
    label: 'pending',
    color: 'hsl(var(--chart-1))'
  },
  safari: {
    label: 'accepted',
    color: 'hsl(var(--chart-2))'
  },
  firefox: {
    label: 'registered',
    color: 'hsl(var(--chart-3))'
  }
} satisfies ChartConfig;
