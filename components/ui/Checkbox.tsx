'use client';

import { InputHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'type'> {
  children: ReactNode;
  error?: string;
  onChange?: (checked: boolean) => void;
}

export function Checkbox({
  children,
  error,
  onChange,
  className,
  ...props
}: CheckboxProps) {
  return (
    <div className="w-full">
      <label className="flex items-start gap-2 cursor-pointer">
        <input
          type="checkbox"
          onChange={(e) => onChange?.(e.target.checked)}
          className={cn(
            'mt-1 w-4 h-4 rounded border-gray-300 text-[#00C9CC] focus:ring-[#00C9CC]',
            className
          )}
          {...props}
        />
        <span className="text-sm text-gray-700">{children}</span>
      </label>
      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}
