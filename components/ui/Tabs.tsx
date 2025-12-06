'use client';

import { cn } from '@/lib/utils';

export interface Tab {
  id: string;
  label: string;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (tabId: string) => void;
}

export function Tabs({ tabs, activeTab, onChange }: TabsProps) {
  return (
    <div className="w-full flex justify-center">
      <div className="flex flex-wrap gap-3 justify-center">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={cn(
              'px-8 py-4 font-medium text-base transition-all duration-300 rounded-xl',
              'hover:shadow-md',
              activeTab === tab.id
                ? 'text-white shadow-lg'
                : 'bg-white hover:bg-gray-50'
            )}
            style={{
              ...(activeTab === tab.id
                ? { backgroundColor: 'var(--color-primary)' }
                : { color: 'var(--color-text-secondary)' }
              )
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
