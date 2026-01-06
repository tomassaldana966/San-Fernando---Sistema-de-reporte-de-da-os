'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, FilePlus2, List, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavLink {
  href: string;
  label: string;
}

interface BottomNavProps {
  links: NavLink[];
  onSignOut: () => void;
}

const iconMap: { [key: string]: React.ReactNode } = {
  '/home': <Home className="h-6 w-6" />,
  '/report': <FilePlus2 className="h-6 w-6" />,
  '/registry': <List className="h-6 w-6" />,
};

export default function BottomNav({ links, onSignOut }: BottomNavProps) {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t bg-card/95 backdrop-blur-sm md:hidden">
      <nav className="grid h-16 grid-cols-4 items-center">
        {links.map(link => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'flex flex-col items-center justify-center gap-1 transition-colors',
              pathname === link.href ? 'text-primary' : 'text-muted-foreground hover:text-primary'
            )}
          >
            {iconMap[link.href]}
            <span className="text-xs font-medium">{link.label.split(' ')[0]}</span>
          </Link>
        ))}
        <button
          onClick={onSignOut}
          className="flex flex-col items-center justify-center gap-1 text-muted-foreground hover:text-primary"
        >
          <LogOut className="h-6 w-6" />
          <span className="text-xs font-medium">Salir</span>
        </button>
      </nav>
    </div>
  );
}
