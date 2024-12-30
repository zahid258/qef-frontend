import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-lg px-4 py-3 text-xs font-semibold transition-colors focus:outline-none',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-primary text-primary-foreground shadow',
        secondary:
          'border-transparent bg-green-100 text-green-700 border border-green-300',
        destructive:
          'border-transparent bg-red-500 text-white shadow hover:bg-red-600',
        outline: 'text-foreground border border-gray-300',
        inactive: 'bg-gray-100 px-6 py-2 text-base font-normal text-gray-700 border border-gray-300 whitespace-nowrap overflow-hidden text-ellipsis',
        active: 'bg-teal-100 px-9 py-2 text-base font-normal text-teal-700 border border-teal-300',        
        infinity: 'bg-gray-900 px-9 py-2 text-base font-normal text-white border-none shadow-sm hover:bg-gray-800'
      }
    },
    defaultVariants: {
      variant: 'default'
    }
  }
);

interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = ({ className, variant, ...props }: BadgeProps) => {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
};

export { Badge };
