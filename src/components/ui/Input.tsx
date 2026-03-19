import { cn } from '@lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?:  React.ReactNode;
}

export function Input({ label, icon, className, ...props }: InputProps) {
  return (
    <div className="space-y-1">
      {label && <label className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">{label}</label>}
      <div className="relative">
        {icon && <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500">{icon}</span>}
        <input
          className={cn(
            'w-full bg-gray-800/60 border border-gray-700 rounded-md text-sm text-white placeholder-gray-600',
            'px-2.5 py-1.5 focus:outline-none focus:border-blue-500 transition-colors',
            icon && 'pl-8',
            className
          )}
          {...props}
        />
      </div>
    </div>
  );
}
