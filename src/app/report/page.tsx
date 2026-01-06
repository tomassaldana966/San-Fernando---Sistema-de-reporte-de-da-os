import MainAppLayout from '@/components/layout/MainAppLayout';
import ReportForm from '@/components/report/ReportForm';

export default function ReportPage() {
  return (
    <MainAppLayout>
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-headline">Generar Reporte</h1>
          <p className="text-muted-foreground">
            Completa el formulario para reportar un daño en la infraestructura.
          </p>
        </div>
        <ReportForm />
      </div>
    </MainAppLayout>
  );
}
