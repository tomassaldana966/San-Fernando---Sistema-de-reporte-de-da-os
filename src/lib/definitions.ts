export const reportStatuses = ['En proceso', 'Resuelto', 'Descartado'] as const;
export const reportTypes = ['Alumbrado', 'Vialidad', 'Aseo', 'Otro'] as const;
export const reportTags = ['Poste caído', 'Luminaria quemada', 'Bache', 'Fuga de agua', 'Basura acumulada', 'Señalética dañada'] as const;

export type ReportStatus = typeof reportStatuses[number];
export type ReportType = typeof reportTypes[number];
export type ReportTag = typeof reportTags[number];

export type Report = {
  id: string;
  createdAt: string;
  type: ReportType;
  tags: ReportTag[];
  description: string;
  address: string;
  lat: number | null;
  lng: number | null;
  status: ReportStatus;
};

export type UserRole = 'user' | 'admin';
