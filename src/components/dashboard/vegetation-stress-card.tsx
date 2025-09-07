
"use client";

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { predictVegetationStress } from '@/ai/flows/predict-vegetation-stress';
import type { PredictVegetationStressOutput } from '@/ai/flows/predict-vegetation-stress';

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Leaf, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useTranslation } from '@/hooks/use-translation';

const FormSchema = z.object({
  spectralDataUri: z.any().refine(fileList => fileList.length === 1, 'Spectral image is required.'),
  environmentalData: z.string().min(10, "Environmental data must be at least 10 characters."),
  historicalData: z.string().min(10, "Historical data must be at least 10 characters."),
  fieldId: z.string().min(1, 'Field ID is required.'),
});

type FormValues = z.infer<typeof FormSchema>;

const getBadgeVariant = (level: string) => {
  switch (level?.toLowerCase()) {
    case 'high':
      return 'destructive';
    case 'medium':
      return 'secondary';
    default:
      return 'default';
  }
};

export function VegetationStressCard() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictVegetationStressOutput | null>(null);
  const { toast } = useToast();
  const { t } = useTranslation();

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      fieldId: 'A-12',
      environmentalData: 'Soil moisture: 45%, Air temp: 30°C, Humidity: 60%, Leaf wetness: detected for 2 hours this morning.',
      historicalData: 'This field has a history of moderate potassium deficiency. Last year\'s yield was slightly below average.',
    },
  });

  const fileRef = form.register("spectralDataUri");

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setLoading(true);
    setResult(null);

    const file = data.spectralDataUri[0];
    const reader = new FileReader();

    reader.onload = async (e) => {
      try {
        const spectralDataUri = e.target?.result as string;
        if (!spectralDataUri) {
          throw new Error("Could not read file.");
        }
        
        const response = await predictVegetationStress({ ...data, spectralDataUri });
        setResult(response);
      } catch (error) {
        console.error(error);
        toast({
          variant: 'destructive',
          title: t('vegetationStress.toast.error.title'),
          description: error instanceof Error ? error.message : "An unexpected error occurred.",
        });
      } finally {
        setLoading(false);
      }
    };
    
    reader.onerror = () => {
        toast({
            variant: 'destructive',
            title: t('vegetationStress.toast.fileError.title'),
            description: t('vegetationStress.toast.fileError.description'),
        });
        setLoading(false);
    }

    reader.readAsDataURL(file);
  };

  return (
    <Card className="glass-effect">
      <CardHeader>
        <CardTitle>{t('vegetationStress.title')}</CardTitle>
        <CardDescription>{t('vegetationStress.description')}</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
               <FormField
                control={form.control}
                name="fieldId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('vegetationStress.fieldIdLabel')}</FormLabel>
                    <FormControl>
                      <Input placeholder={t('vegetationStress.fieldIdPlaceholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="spectralDataUri"
                render={() => (
                  <FormItem>
                    <FormLabel>{t('vegetationStress.spectralImageLabel')}</FormLabel>
                    <FormControl>
                      <Input type="file" accept="image/*" {...fileRef} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="environmentalData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('vegetationStress.environmentalDataLabel')}</FormLabel>
                    <FormControl>
                      <Textarea placeholder={t('vegetationStress.environmentalDataPlaceholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="historicalData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('vegetationStress.historicalDataLabel')}</FormLabel>
                    <FormControl>
                      <Textarea placeholder={t('vegetationStress.historicalDataPlaceholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t('vegetationStress.predictingButton')}...
                </>
              ) : (
                t('vegetationStress.predictButton')
              )}
            </Button>
          </CardFooter>
        </form>
      </Form>
      {result && !loading && (
        <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-4 items-center">
                <div className="flex items-center gap-2">
                    <span className="font-medium">{t('vegetationStress.stressLevel')}:</span>
                    <Badge variant={getBadgeVariant(result.stressLevel)}>{result.stressLevel}</Badge>
                </div>
                <div className="flex items-center gap-2">
                    <span className="font-medium">{t('vegetationStress.diseaseRisk')}:</span>
                    <Badge variant={getBadgeVariant(result.diseaseRisk)}>{result.diseaseRisk}</Badge>
                </div>
            </div>

          <Alert>
            <Leaf className="h-4 w-4" />
            <AlertTitle>{t('vegetationStress.evidenceSummary')}</AlertTitle>
            <AlertDescription>
              {result.evidence}
            </AlertDescription>
          </Alert>
          <Alert variant="default" className="bg-primary/10">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <AlertTitle className="text-primary">{t('vegetationStress.recommendations')}</AlertTitle>
            <AlertDescription>
              {result.recommendations}
            </AlertDescription>
          </Alert>
        </CardContent>
      )}
    </Card>
  );
}
