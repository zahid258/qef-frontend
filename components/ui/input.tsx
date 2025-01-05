import * as React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  arabicLabel?: string;
  required?: boolean;
  arabic?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    { className, type, label, required, arabic, arabicLabel, ...props },
    ref
  ) => {
    const handleWheel = (e: React.WheelEvent) => {
      e.preventDefault();
    };

    const handleFocus = (e: any) => {
      e.target.addEventListener('wheel', (e: any) => handleWheel(e));
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      e.target.removeEventListener('wheel', (e: any) => handleWheel(e));
    };

    return (
      <div className="relative w-full">
        <input
          type={type}
          className={cn(
            'flex h-14 w-full rounded-lg border border-gray-300 bg-white px-4 pb-0 pt-3 text-base text-black shadow-sm transition-colors focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
            arabic ? 'text-right' : 'text-left',
            className
          )}
          onFocus={handleFocus}
          onBlur={handleBlur}
          ref={ref}
          {...props}
        />
        <label
          className={cn(
            'absolute top-1 flex w-full justify-between px-4 text-xs text-gray-500 transition-all md:text-sm '
          )}
        >
          <span>
            {label} <span className=" text-red-500">{required && '*'}</span>
          </span>
          <span>{arabicLabel}</span>
        </label>
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input };
