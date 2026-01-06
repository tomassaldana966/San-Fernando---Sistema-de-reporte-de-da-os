'use client';

import { useTransition } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { updateReportStatus } from '@/lib/actions';
import { reportStatuses, type ReportStatus } from '@/lib/definitions';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

interface StatusUpdaterProps {
  reportId: string;
  currentStatus: ReportStatus;
}

export default function StatusUpdater({ reportId, currentStatus }: StatusUpdaterProps) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const onStatusChange = (newStatus: ReportStatus) => {
    startTransition(async () => {
      const result = await updateReportStatus(reportId, newStatus);
      if (result?.message) {
        toast({
            title: 'Estado actualizado',
            description: `El reporte #${reportId} ahora está "${newStatus}".`
        });
      } else {
        toast({
            title: 'Error',
            description: 'No se pudo actualizar el estado.',
            variant: 'destructive',
        });
      }
    });
  };

  return (
    <div className="flex items-center gap-2">
      {isPending && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
      <Select onValueChange={onStatusChange} defaultValue={currentStatus} disabled={isPending}>
        <SelectTrigger className="w-full md:w-[180px]">
          <SelectValue placeholder="Cambiar estado" />
        </SelectTrigger>
        <SelectContent>
          {reportStatuses.map((status) => (
            <SelectItem key={status} value={status}>
              {status}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
