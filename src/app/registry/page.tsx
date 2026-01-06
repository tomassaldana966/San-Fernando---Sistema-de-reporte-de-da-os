import MainAppLayout from '@/components/layout/MainAppLayout';
import { getReports } from '@/lib/data';
import RegistryView from '@/components/registry/RegistryView';

export const dynamic = 'force-dynamic';

export default async function RegistryPage() {
  const reports = await getReports();

  return (
    <MainAppLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold font-headline">Registro de Reportes</h1>
          <p className="text-muted-foreground">
            Visualiza y gestiona todos los reportes generados en el sistema.
          </p>
        </div>
        <RegistryView reports={reports} />
      </div>
    </MainAppLayout>
  );
}
