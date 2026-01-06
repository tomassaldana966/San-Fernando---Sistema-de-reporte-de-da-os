'use client';

import { useFormState } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useEffect, useState } from 'react';

import { createReport } from '@/lib/actions';
import { reportTags, reportTypes } from '@/lib/definitions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Loader2, LocateFixed } from 'lucide-react';
import { Card, CardContent } from '../ui/card';

const ReportSchema = z.object({
  type: z.enum(reportTypes, {
    errorMap: () => ({ message: 'Por favor, seleccione un tipo de reporte.' }),
  }),
  tags: z.array(z.string()).min(1, 'Debe seleccionar al menos una etiqueta.'),
  description: z.string().min(10, 'La descripción debe tener al menos 10 caracteres.'),
  address: z.string().min(5, 'La dirección debe tener al menos 5 caracteres.'),
  lat: z.number().nullable(),
  lng: z.number().nullable(),
});

type ReportFormValues = z.infer<typeof ReportSchema>;

export default function ReportForm() {
  const { toast } = useToast();
  const [formState, formAction] = useFormState(createReport, { message: '', errors: {}, success: false });
  const [isPending, setIsPending] = useState(false);
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  const form = useForm<ReportFormValues>({
    resolver: zodResolver(ReportSchema),
    defaultValues: {
      type: undefined,
      tags: [],
      description: '',
      address: '',
      lat: null,
      lng: null,
    },
  });

  useEffect(() => {
    if (formState.message) {
      if (formState.success) {
        toast({
          title: 'Éxito',
          description: formState.message,
        });
        form.reset();
      } else {
        toast({
          title: 'Error',
          description: formState.message,
          variant: 'destructive',
        });
      }
    }
    setIsPending(false);
  }, [formState, toast, form]);

  const handleFormSubmit = (data: ReportFormValues) => {
    setIsPending(true);
    const formData = new FormData();
    formData.append('type', data.type);
    data.tags.forEach(tag => formData.append('tags', tag));
    formData.append('description', data.description);
    formData.append('address', data.address);
    if(data.lat) formData.append('lat', data.lat.toString());
    if(data.lng) formData.append('lng', data.lng.toString());
    formAction(formData);
  };
  
  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      setIsGettingLocation(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          form.setValue('lat', latitude);
          form.setValue('lng', longitude);
          toast({
            title: 'Ubicación obtenida',
            description: 'Coordenadas capturadas con éxito.',
          });
          setIsGettingLocation(false);
        },
        (error) => {
          console.error("Error getting location: ", error);
          toast({
            title: 'Error de ubicación',
            description: 'No se pudo obtener la ubicación. Verifique los permisos.',
            variant: 'destructive',
          });
          setIsGettingLocation(false);
        }
      );
    } else {
      toast({
        title: 'Error de compatibilidad',
        description: 'La geolocalización no es compatible con este navegador.',
        variant: 'destructive',
      });
    }
  };


  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-8">
        <Card>
            <CardContent className="pt-6">
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>1. Tipo de reporte</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="grid grid-cols-2 gap-4"
                >
                  {reportTypes.map((type) => (
                    <FormItem key={type} className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value={type} />
                      </FormControl>
                      <FormLabel className="font-normal">{type}</FormLabel>
                    </FormItem>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        </CardContent>
        </Card>

        <Card>
            <CardContent className="pt-6">
        <FormField
          control={form.control}
          name="tags"
          render={() => (
            <FormItem>
              <div className="mb-4">
                <FormLabel>2. Etiquetas (selección múltiple)</FormLabel>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {reportTags.map((item) => (
                <FormField
                  key={item}
                  control={form.control}
                  name="tags"
                  render={({ field }) => {
                    return (
                      <FormItem
                        key={item}
                        className="flex flex-row items-start space-x-3 space-y-0"
                      >
                        <FormControl>
                          <Checkbox
                            checked={field.value?.includes(item)}
                            onCheckedChange={(checked) => {
                              return checked
                                ? field.onChange([...(field.value || []), item])
                                : field.onChange(
                                    field.value?.filter(
                                      (value) => value !== item
                                    )
                                  )
                            }}
                          />
                        </FormControl>
                        <FormLabel className="text-sm font-normal">
                          {item}
                        </FormLabel>
                      </FormItem>
                    )
                  }}
                />
              ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        </CardContent>
        </Card>

        <Card>
            <CardContent className="pt-6 space-y-4">
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>3. Descripción del daño</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Describa el problema con el mayor detalle posible."
                  className="resize-y min-h-[100px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>4. Calle / Dirección</FormLabel>
              <FormControl>
                <Input placeholder="Ej: Av. Libertador 123" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        </CardContent>
        </Card>

        <Card>
            <CardContent className="pt-6">
        <div className="space-y-4">
            <FormLabel>5. Coordenadas Geográficas</FormLabel>
            <div className="flex flex-col sm:flex-row gap-4">
                <Button type="button" variant="outline" onClick={handleGetCurrentLocation} disabled={isGettingLocation} className="w-full">
                {isGettingLocation ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                    <LocateFixed className="mr-2 h-4 w-4" />
                )}
                Usar mi ubicación actual
                </Button>
            </div>
            {(form.watch('lat') && form.watch('lng')) && (
            <div className='text-sm text-muted-foreground bg-muted/50 p-3 rounded-md'>
                Latitud: {form.watch('lat')?.toFixed(5)}, Longitud: {form.watch('lng')?.toFixed(5)}
            </div>
            )}
        </div>
        </CardContent>
        </Card>


        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Enviar Reporte
        </Button>
      </form>
    </Form>
  );
}
