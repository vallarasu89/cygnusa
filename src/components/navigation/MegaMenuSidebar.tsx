import React from 'react';
import { MegaMenuCategory } from '@/data/navigation';
import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';

interface MegaMenuSidebarProps {
  categories: MegaMenuCategory[];
  activeCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
}

export const MegaMenuSidebar: React.FC<MegaMenuSidebarProps> = ({
  categories,
  activeCategoryId,
  onSelectCategory,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = categories[(index + 1) % categories.length];
      if (next) onSelectCategory(next.id);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = categories[(index - 1 + categories.length) % categories.length];
      if (prev) onSelectCategory(prev.id);
    }
  };

  return (
    <div className="w-full h-full bg-cygnusa-ether/50 border-r border-cygnusa-border/80 p-5 lg:p-6 flex flex-col justify-start">
      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-cygnusa-mist mb-3 px-3 font-heading">
        Categories
      </span>
      <ul className="space-y-1" role="tablist" aria-orientation="vertical">
        {categories.map((category, index) => {
          const isActive = category.id === activeCategoryId;
          return (
            <li key={category.id} role="presentation">
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category.id)}
                onMouseEnter={() => onSelectCategory(category.id)}
                onFocus={() => onSelectCategory(category.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={cn(
                  'w-full flex items-center justify-between text-left px-3.5 py-2.5 rounded-r-[5px] rounded-l-[2px] font-sans text-sm transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cygnusa-sky/40',
                  isActive
                    ? 'bg-white text-cygnusa-cosmic font-bold border-l-[3px] border-cygnusa-sky shadow-subtle'
                    : 'text-cygnusa-void/80 font-medium border-l-[3px] border-transparent hover:bg-white/80 hover:text-cygnusa-cosmic'
                )}
              >
                <span className="truncate">{category.title}</span>
                <ChevronRight
                  className={cn(
                    'w-4 h-4 shrink-0 transition-transform duration-150',
                    isActive ? 'text-cygnusa-sky translate-x-0.5' : 'text-slate-400'
                  )}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
