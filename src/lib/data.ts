import type { Report, ReportStatus, ReportTag, ReportType } from './definitions';
import { reportStatuses, reportTags, reportTypes } from './definitions';

let reports: Report[] = [
  {
    id: '1',
    createdAt: '2024-07-20T10:00:00Z',
    type: 'Alumbrado',
    tags: ['Luminaria quemada'],
    description: 'La luz del poste en la esquina de mi casa no funciona desde hace una semana.',
    address: 'Av. Manso de Velasco 123',
    lat: -34.585,
    lng: -70.98,
    status: 'En proceso',
  },
  {
    id: '2',
    createdAt: '2024-07-19T15:30:00Z',
    type: 'Vialidad',
    tags: ['Bache'],
    description: 'Hay un bache muy grande en la calle, peligroso para los autos.',
    address: 'Calle Rancagua 456',
    lat: -34.58,
    lng: -70.985,
    status: 'Resuelto',
  },
  {
    id: '3',
    createdAt: '2024-07-21T09:00:00Z',
    type: 'Aseo',
    tags: ['Basura acumulada'],
    description: 'Mucha basura acumulada en el paradero de la locomoción colectiva.',
    address: 'O\'Higgins con Chacabuco',
    lat: -34.575,
    lng: -70.99,
    status: 'En proceso',
  },
  {
    id: '4',
    createdAt: '2024-07-18T11:20:00Z',
    type: 'Vialidad',
    tags: ['Señalética dañada'],
    description: 'La señal de "PARE" está doblada y no se ve bien.',
    address: 'Calle Valdivia 789',
    lat: -34.57,
    lng: -70.975,
    status: 'Descartado',
  },
  {
    id: '5',
    createdAt: '2024-07-22T14:00:00Z',
    type: 'Alumbrado',
    tags: ['Poste caído', 'Luminaria quemada'],
    description: 'Poste de luz se cayó con el viento. Está en el suelo y es un peligro.',
    address: 'Cardenal Caro 321',
    lat: -34.59,
    lng: -70.97,
    status: 'En proceso',
  },
];

// Simulate database delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function getReports(): Promise<Report[]> {
  await delay(500);
  return reports.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function addReport(data: {
  type: ReportType;
  tags: ReportTag[];
  description: string;
  address: string;
  lat: number | null;
  lng: number | null;
}) {
  await delay(1000);
  const newReport: Report = {
    id: (reports.length + 1).toString(),
    createdAt: new Date().toISOString(),
    status: 'En proceso',
    ...data,
  };
  reports.unshift(newReport);
  return newReport;
}

export async function updateReportStatus(id: string, status: ReportStatus) {
  await delay(500);
  const reportIndex = reports.findIndex(r => r.id === id);
  if (reportIndex !== -1) {
    reports[reportIndex].status = status;
    return reports[reportIndex];
  }
  throw new Error('Report not found');
}

export async function getReportSummary() {
    await delay(300);
    const total = reports.length;
    const enProceso = reports.filter(r => r.status === 'En proceso').length;
    const resueltos = reports.filter(r => r.status === 'Resuelto').length;
    return { total, enProceso, resueltos };
}
