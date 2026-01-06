import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Report, ReportStatus } from '@/lib/definitions';
import StatusUpdater from './StatusUpdater';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface ReportListProps {
  reports: Report[];
}

const statusColors: Record<ReportStatus, string> = {
  'En proceso': 'bg-yellow-500/20 text-yellow-700 border-yellow-500/30',
  'Resuelto': 'bg-green-500/20 text-green-700 border-green-500/30',
  'Descartado': 'bg-gray-500/20 text-gray-700 border-gray-500/30',
};

export default function ReportList({ reports }: ReportListProps) {
  if (reports.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p>No hay reportes para mostrar.</p>
      </div>
    );
  }
  return (
    <div className="space-y-4">
      {reports.map((report) => (
        <Card key={report.id}>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-lg">{report.type}</CardTitle>
                <CardDescription>{report.address}</CardDescription>
              </div>
              <Badge className={cn('whitespace-nowrap', statusColors[report.status])}>
                {report.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">{report.description}</p>
            <div className="flex flex-wrap gap-2">
              {report.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
            <p className="text-xs text-muted-foreground pt-2">
              Creado: {format(new Date(report.createdAt), "d 'de' MMMM, yyyy 'a las' HH:mm", { locale: es })}
            </p>
          </CardContent>
          <CardFooter>
            <StatusUpdater reportId={report.id} currentStatus={report.status} />
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
