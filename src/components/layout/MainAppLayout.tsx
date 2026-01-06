'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useRole } from '@/hooks/use-role';
import { useIsMobile } from '@/hooks/use-mobile';
import AppHeader from './AppHeader';
import BottomNav from './BottomNav';
import { Loader2 } from 'lucide-react';

export default function MainAppLayout({ children }: { children: React.ReactNode }) {
  const { role, isLoading, setRole } = useRole();
  const router = useRouter();
  const pathname = usePathname();
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!isLoading) {
      if (!role) {
        router.replace('/');
      } else if (role === 'user' && pathname === '/registry') {
        router.replace('/home');
      }
    }
  }, [role, isLoading, pathname, router]);

  const handleSignOut = () => {
    setRole(null);
    router.replace('/');
  };

  if (isLoading || !role) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  const navLinks = [
    { href: '/home', label: 'Home', admin: false },
    { href: '/report', label: 'Generar Reporte', admin: false },
    { href: '/registry', label: 'Registro de Reportes', admin: true },
  ].filter(link => !link.admin || role === 'admin');

  return (
    <div className="flex flex-col min-h-screen">
      {isMobile ? (
        <BottomNav links={navLinks} onSignOut={handleSignOut} />
      ) : (
        <AppHeader links={navLinks} role={role} onSignOut={handleSignOut} />
      )}
      <main className="flex-grow container mx-auto px-4 py-8 pb-24 md:pb-8">
        {children}
      </main>
    </div>
  );
}
