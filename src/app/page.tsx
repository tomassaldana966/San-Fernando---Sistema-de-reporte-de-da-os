'use client';

import { useRouter } from 'next/navigation';
import { User, Shield } from 'lucide-react';
import { useRole } from '@/hooks/use-role';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { UserRole } from '@/lib/definitions';

export default function RoleSelectorPage() {
  const { setRole } = useRole();
  const router = useRouter();

  const handleRoleSelect = (role: UserRole) => {
    if (role) {
      setRole(role);
      router.push('/home');
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          Catastro de Daños
        </h1>
        <p className="text-muted-foreground text-lg mt-2">
          Municipalidad de San Fernando
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-2xl">
        <Card
          className="cursor-pointer hover:shadow-lg hover:border-primary transition-all duration-300"
          onClick={() => handleRoleSelect('user')}
        >
          <CardHeader className="flex flex-col items-center justify-center text-center">
            <User className="w-16 h-16 text-primary mb-4" />
            <CardTitle className="font-headline text-2xl">Usuario</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-center text-muted-foreground">
              Generar y visualizar reportes de daños en la infraestructura pública.
            </p>
          </CardContent>
        </Card>
        <Card
          className="cursor-pointer hover:shadow-lg hover:border-primary transition-all duration-300"
          onClick={() => handleRoleSelect('admin')}
        >
          <CardHeader className="flex flex-col items-center justify-center text-center">
            <Shield className="w-16 h-16 text-primary mb-4" />
            <CardTitle className="font-headline text-2xl">Administrador</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-center text-muted-foreground">
              Gestionar reportes, cambiar estados y administrar el sistema.
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
