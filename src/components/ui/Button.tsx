import { cn } from '@lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?:    'sm' | 'md';
}

export function Button({ variant = 'primary', size = 'md', className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center gap-1.5 font-medium rounded-md transition-all disabled:opacity-50',
        size === 'sm' ? 'text-xs px-2.5 py-1.5' : 'text-sm px-3 py-2',
        variant === 'primary'   && 'bg-blue-600 hover:bg-blue-500 text-white',
        variant === 'secondary' && 'bg-gray-800 hover:bg-gray-700 text-blue-300 border border-gray-700',
        variant === 'ghost'     && 'text-gray-400 hover:text-white hover:bg-gray-800',
        variant === 'danger'    && 'bg-red-950/30 hover:bg-red-900/40 text-red-400 border border-red-900/40',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
