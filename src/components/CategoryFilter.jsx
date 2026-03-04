import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  Network, 
  Shield, 
  Cloud, 
  GitBranch, 
  Code, 
  Headphones,
  LayoutGrid
} from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = [
  { value: 'all', label: 'Todos', icon: LayoutGrid },
  { value: 'redes', label: 'Redes', icon: Network },
  { value: 'seguranca', label: 'Segurança', icon: Shield },
  { value: 'cloud', label: 'Cloud', icon: Cloud },
  { value: 'devops', label: 'DevOps', icon: GitBranch },
  { value: 'programacao', label: 'Programação', icon: Code },
  { value: 'suporte', label: 'Suporte', icon: Headphones },
];

export default function CategoryFilter({ selected, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {categories.map((category) => {
        const Icon = category.icon;
        const isSelected = selected === category.value;
        
        return (
          <Button
            key={category.value}
            variant={isSelected ? "default" : "outline"}
            onClick={() => onChange(category.value)}
            className={cn(
              "rounded-full px-5 py-2 transition-all",
              isSelected 
                ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25" 
                : "border-slate-200 hover:border-blue-300 hover:text-blue-600"
            )}
          >
            <Icon className="w-4 h-4 mr-2" />
            {category.label}
          </Button>
        );
      })}
    </div>
  );
}