import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Hourglass, CheckCircle } from 'lucide-react';

interface SummaryCardsProps {
  summary: {
    total: number;
    enProceso: number;
    resueltos: number;
  };
}

export default function SummaryCards({ summary }: SummaryCardsProps) {
  const { total, enProceso, resueltos } = summary;

  const summaryData = [
    {
      title: 'Reportes Totales',
      value: total,
      icon: <FileText className="h-6 w-6 text-muted-foreground" />,
    },
    {
      title: 'En Proceso',
      value: enProceso,
      icon: <Hourglass className="h-6 w-6 text-muted-foreground" />,
    },
    {
      title: 'Resueltos',
      value: resueltos,
      icon: <CheckCircle className="h-6 w-6 text-muted-foreground" />,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {summaryData.map(item => (
        <Card key={item.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
            {item.icon}
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{item.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
