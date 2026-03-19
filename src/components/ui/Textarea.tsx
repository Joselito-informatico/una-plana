import { cn } from '@lib/utils';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export function Textarea({ label, className, ...props }: TextareaProps) {
  return (
    <div className="space-y-1">
      {label && <label className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">{label}</label>}
      <textarea
        className={cn(
          'w-full bg-gray-800/60 border border-gray-700 rounded-md text-sm text-white placeholder-gray-600',
          'px-2.5 py-1.5 focus:outline-none focus:border-blue-500 transition-colors resize-none leading-relaxed',
          className
        )}
        {...props}
      />
    </div>
  );
}
