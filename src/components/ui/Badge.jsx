import React from 'react';
import { cn } from '../../lib/utils';

export function Badge({ 
  className, 
  variant = 'default',
  children,
  ...props 
}) {
  const variants = {
    default: 'bg-gray-100 text-gray-800',
    success: 'bg-green-100 text-primary border border-green-200',
    warning: 'bg-amber-100 text-amber-800 border border-amber-200',
    danger: 'bg-red-100 text-accent border border-red-200',
    primary: 'bg-surface-light text-primary border border-primary/20'
  };

  return (
    <span 
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
