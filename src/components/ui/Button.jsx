import React from 'react';
import { cn } from '../../lib/utils';

const buttonVariants = {
  primary: 'bg-primary hover:bg-primary/90 text-white shadow-card',
  secondary: 'bg-surface hover:bg-surface/80 text-foreground border border-border',
  outline: 'border border-border hover:bg-accent hover:text-white',
  icon: 'h-10 w-10 bg-surface hover:bg-surface/80 border border-border'
};

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'default',
  className,
  disabled,
  ...props 
}) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50',
        size === 'sm' && 'h-8 px-3 text-xs',
        size === 'default' && 'h-10 px-4 py-2',
        size === 'lg' && 'h-12 px-8',
        buttonVariants[variant],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}