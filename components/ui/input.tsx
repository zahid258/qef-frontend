import { cn } from '@/lib/utils';
import * as React from 'react';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  required?: boolean;
  arabic?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, label, required, arabic, ...props }, ref) => {
    return (
      <div className="relative w-full">
        <input
          type={type}
          className={cn(
            'flex h-14 w-full rounded-lg border border-gray-300 bg-white px-4 pb-0 pt-3 text-base text-black shadow-sm transition-colors focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
            arabic ? 'text-right' : 'text-left',
            className
          )}
          ref={ref}
          {...props}
        />
        <label
          className={cn(
            'absolute left-4 top-1 text-sm text-gray-500 transition-all',
            required
              ? 'after:ml-0.5 after:text-red-500 after:content-["*"]'
              : ''
          )}
        >
          {label}
        </label>
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input };
