import { Cpu, Trophy, Globe, Briefcase } from 'lucide-react';
import type { CategoryName } from '@/lib/types';

interface CategoryIconProps {
  category: CategoryName;
  className?: string;
}

export function CategoryIcon({ category, className }: CategoryIconProps) {
  switch (category) {
    case 'Technology':
      return <Cpu className={className} />;
    case 'Sports':
      return <Trophy className={className} />;
    case 'World News':
      return <Globe className={className} />;
    case 'Business':
      return <Briefcase className={className} />;
    default:
      return null;
  }
}
