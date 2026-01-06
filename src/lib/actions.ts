'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { addReport, updateReportStatus as updateStatus } from '@/lib/data';
import { reportStatuses, reportTags, reportTypes } from './definitions';

const ReportSchema = z.object({
  type: z.enum(reportTypes, {
    errorMap: () => ({ message: 'Por favor, seleccione un tipo de reporte.' }),
  }),
  tags: z.array(z.enum(reportTags)).min(1, 'Debe seleccionar al menos una etiqueta.'),
  description: z.string().min(10, 'La descripción debe tener al menos 10 caracteres.'),
  address: z.string().min(5, 'La dirección debe tener al menos 5 caracteres.'),
  lat: z.number().nullable(),
  lng: z.number().nullable(),
});

export async function createReport(prevState: any, formData: FormData) {
  const rawFormData = Object.fromEntries(formData.entries());
  
  // Convert tags from a single string to an array
  const formDataWithTags = {
      ...rawFormData,
      tags: formData.getAll('tags'),
  };

  const validatedFields = ReportSchema.safeParse(formDataWithTags);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Error de validación. Por favor, revise los campos.',
    };
  }

  try {
    await addReport(validatedFields.data);
  } catch (error) {
    return {
      message: 'Error en la base de datos: No se pudo crear el reporte.',
    };
  }

  revalidatePath('/home');
  revalidatePath('/registry');
  return {
    message: 'Reporte creado con éxito.',
    errors: {},
    success: true,
  };
}

export async function updateReportStatus(reportId: string, status: z.infer<typeof z.enum<any>>){
    const validatedStatus = z.enum(reportStatuses).safeParse(status);

    if (!validatedStatus.success) {
        return { message: 'Estado inválido.' };
    }

    try {
        await updateStatus(reportId, validatedStatus.data);
        revalidatePath('/registry');
        revalidatePath('/home');
        return { message: 'Estado actualizado.' };
    } catch (error) {
        return { message: 'Error al actualizar el estado.' };
    }
}
