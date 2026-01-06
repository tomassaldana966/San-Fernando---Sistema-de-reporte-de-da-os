'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { LogOut, Shield, User, Send } from 'lucide-react';
import type { UserRole } from '@/lib/definitions';

interface NavLink {
  href: string;
  label: string;
}

interface AppHeaderProps {
  links: NavLink[];
  role: UserRole;
  onSignOut: () => void;
}

export default function AppHeader({ links, role, onSignOut }: AppHeaderProps) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-card shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
           <Send className="h-7 w-7 text-primary" />
          <Link href="/home" className="text-xl font-bold font-headline text-primary">
            Catastro San Fernando
          </Link>
        </div>
        <nav className="flex items-center gap-6 text-sm">
          {links.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'transition-colors hover:text-primary',
                pathname === link.href ? 'text-primary font-semibold' : 'text-muted-foreground'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-sm font-medium text-muted-foreground">
            {role === 'admin' ? (
              <Shield className="h-4 w-4 text-primary" />
            ) : (
              <User className="h-4 w-4 text-primary" />
            )}
            <span className="capitalize">{role}</span>
          </div>
          <Button variant="ghost" size="icon" onClick={onSignOut} aria-label="Cerrar sesión">
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
