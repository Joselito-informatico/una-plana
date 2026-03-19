import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface CollapsibleSectionProps {
  title:        string;
  icon?:        React.ReactNode;
  defaultOpen?: boolean;
  children:     React.ReactNode;
}

export function CollapsibleSection({ title, icon, defaultOpen = false, children }: CollapsibleSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <section className="bg-gray-800/20 border border-gray-800 rounded-lg overflow-hidden hover:border-gray-700 transition-colors">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gray-800/40 px-4 py-3 flex items-center justify-between cursor-pointer select-none hover:bg-gray-800/60 transition-colors"
      >
        <h3 className="flex items-center gap-2 text-sm font-bold text-gray-200">
          {icon}
          {title}
        </h3>
        {isOpen
          ? <ChevronUp  size={16} className="text-gray-500" />
          : <ChevronDown size={16} className="text-gray-500" />
        }
      </div>
      {isOpen && (
        <div className="p-4 border-t border-gray-800">
          {children}
        </div>
      )}
    </section>
  );
}
