import { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'rounded-lg font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed',
        {
          'text-white active:scale-95': variant === 'primary',
          'bg-transparent border-2 hover:text-white': variant === 'secondary',
          'bg-white border-2 text-gray-700': variant === 'outline',
        },
        {
          'px-4 py-2 text-sm': size === 'sm',
          'px-6 py-3 text-base': size === 'md',
          'px-8 py-4 text-lg': size === 'lg',
        },
        className
      )}
      style={{
        ...(variant === 'primary' && {
          backgroundColor: 'var(--color-primary)',
        }),
        ...(variant === 'secondary' && {
          borderColor: 'var(--color-primary)',
          color: 'var(--color-primary)',
        }),
        ...(variant === 'outline' && {
          borderColor: 'var(--color-border-dark)',
        }),
      }}
      onMouseEnter={(e) => {
        if (variant === 'primary') {
          e.currentTarget.style.backgroundColor = 'var(--color-primary-dark)';
        } else if (variant === 'secondary') {
          e.currentTarget.style.backgroundColor = 'var(--color-primary)';
        } else if (variant === 'outline') {
          e.currentTarget.style.borderColor = 'var(--color-border-dark)';
        }
      }}
      onMouseLeave={(e) => {
        if (variant === 'primary') {
          e.currentTarget.style.backgroundColor = 'var(--color-primary)';
        } else if (variant === 'secondary') {
          e.currentTarget.style.backgroundColor = 'transparent';
        }
      }}
      {...props}
    >
      {children}
    </button>
  );
}
