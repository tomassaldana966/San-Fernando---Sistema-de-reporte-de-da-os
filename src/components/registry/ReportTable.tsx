import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Report, ReportStatus } from '@/lib/definitions';
import StatusUpdater from './StatusUpdater';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface ReportTableProps {
  reports: Report[];
}

const statusColors: Record<ReportStatus, string> = {
  'En proceso': 'bg-yellow-500/20 text-yellow-700 border-yellow-500/30',
  'Resuelto': 'bg-green-500/20 text-green-700 border-green-500/30',
  'Descartado': 'bg-gray-500/20 text-gray-700 border-gray-500/30',
};


export default function ReportTable({ reports }: ReportTableProps) {
    if (reports.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p>No hay reportes para mostrar.</p>
      </div>
    );
  }
  
  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Fecha Creación</TableHead>
            <TableHead>Tipo</TableHead>
            <TableHead>Etiquetas</TableHead>
            <TableHead>Dirección</TableHead>
            <TableHead>Estado Actual</TableHead>
            <TableHead className="text-right">Acción</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {reports.map((report) => (
            <TableRow key={report.id}>
              <TableCell className="whitespace-nowrap">
                {format(new Date(report.createdAt), "dd/MM/yy HH:mm", { locale: es })}
              </TableCell>
              <TableCell>{report.type}</TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1 max-w-xs">
                  {report.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </TableCell>
              <TableCell>{report.address}</TableCell>
              <TableCell>
                <Badge className={cn(statusColors[report.status])}>
                  {report.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <StatusUpdater reportId={report.id} currentStatus={report.status} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
