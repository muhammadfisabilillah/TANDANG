import React from 'react';
import { cn } from '../../lib/utils';

export function Button({ 
  className, 
  variant = 'primary', 
  size = 'md',
  children, 
  ...props 
}) {
  const baseStyles = 'inline-flex items-center justify-center rounded-lg font-medium transition-transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer duration-200';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-[#156040] shadow-md hover:shadow-lg',
    ghost: 'bg-transparent text-primary hover:bg-surface-light',
    outline: 'border-2 border-primary text-primary hover:bg-surface-light'
  };

  const sizes = {
    sm: 'h-9 px-4 text-sm',
    md: 'h-12 px-6 text-base',
    lg: 'h-14 px-8 text-lg'
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}
