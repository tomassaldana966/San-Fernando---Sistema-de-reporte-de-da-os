import MainAppLayout from '@/components/layout/MainAppLayout';
import { getReportSummary } from '@/lib/data';
import SummaryCards from '@/components/home/SummaryCards';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { FilePlus2 } from 'lucide-react';

export default async function HomePage() {
  const summary = await getReportSummary();

  return (
    <MainAppLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold font-headline">Inicio</h1>
          <p className="text-muted-foreground">
            Resumen general del estado de los reportes de infraestructura.
          </p>
        </div>

        <SummaryCards summary={summary} />
        
        <Card>
            <CardHeader>
                <CardTitle>Acción Rápida</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground mb-4">¿Detectaste un nuevo problema? Genéralo aquí.</p>
                <Button asChild>
                    <Link href="/report">
                        <FilePlus2 className="mr-2 h-4 w-4" />
                        Generar Nuevo Reporte
                    </Link>
                </Button>
            </CardContent>
        </Card>

      </div>
    </MainAppLayout>
  );
}
