'use client';

import { useIsMobile } from '@/hooks/use-mobile';
import ReportList from './ReportList';
import ReportTable from './ReportTable';
import type { Report } from '@/lib/definitions';

interface RegistryViewProps {
  reports: Report[];
}

export default function RegistryView({ reports }: RegistryViewProps) {
  const isMobile = useIsMobile();

  return isMobile ? <ReportList reports={reports} /> : <ReportTable reports={reports} />;
}
