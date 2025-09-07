
"use client";

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { identifyPestRiskZones } from '@/ai/flows/identify-pest-risk-zones';
import type { IdentifyPestRiskZonesOutput } from '@/ai/flows/identify-pest-risk-zones';

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Bug } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';

const FormSchema = z.object({
  spectralHealthMapDataUri: z.any().refine(fileList => fileList.length === 1, 'Spectral health map is required.'),
  soilConditionSummary: z.string().min(10, "Soil condition summary must be at least 10 characters."),
  environmentalSensorData: z.string().min(10, "Environmental sensor data must be at least 10 characters."),
  historicalPestData: z.string().min(10, "Historical pest data must be at least 10 characters."),
});

type FormValues = z.infer<typeof FormSchema>;

export function PestRiskZonesCard() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IdentifyPestRiskZonesOutput | null>(null);
  const { toast } = useToast();
  const { t } = useTranslation();

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      soilConditionSummary: 'Soil is loamy with good drainage. pH is slightly acidic at 6.5. Organic matter content is at 3.5%.',
      environmentalSensorData: 'Air temp: 28°C, Humidity: 75%, Leaf wetness: detected for 4 hours overnight. Recent rainfall: 5mm.',
      historicalPestData: 'Last season saw minor aphid outbreaks in this region, successfully treated with neem oil. No major infestations in the last 3 years.',
    },
  });
  
  const fileRef = form.register("spectralHealthMapDataUri");

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setLoading(true);
    setResult(null);

    const file = data.spectralHealthMapDataUri[0];
    const reader = new FileReader();

    reader.onload = async (e) => {
      try {
        const spectralHealthMapDataUri = e.target?.result as string;
        if (!spectralHealthMapDataUri) {
          throw new Error("Could not read file.");
        }

        const response = await identifyPestRiskZones({ ...data, spectralHealthMapDataUri });
        setResult(response);
      } catch (error) {
        console.error(error);
        toast({
          variant: 'destructive',
          title: t('pestRisk.toast.error.title'),
          description: error instanceof Error ? error.message : "An unexpected error occurred.",
        });
      } finally {
        setLoading(false);
      }
    };
    
    reader.onerror = () => {
        toast({
            variant: 'destructive',
            title: t('pestRisk.toast.fileError.title'),
            description: t('pestRisk.toast.fileError.description'),
        });
        setLoading(false);
    }

    reader.readAsDataURL(file);
  };

  return (
    <Card className="glass-effect">
      <CardHeader>
        <CardTitle>{t('pestRisk.title')}</CardTitle>
        <CardDescription>{t('pestRisk.description')}</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="spectralHealthMapDataUri"
                render={() => (
                  <FormItem>
                    <FormLabel>{t('pestRisk.spectralMapLabel')}</FormLabel>
                    <FormControl>
                      <Input type="file" accept="image/*" {...fileRef} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="soilConditionSummary"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('pestRisk.soilConditionLabel')}</FormLabel>
                    <FormControl>
                      <Textarea placeholder={t('pestRisk.soilConditionPlaceholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="space-y-4">
               <FormField
                control={form.control}
                name="environmentalSensorData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('pestRisk.environmentalDataLabel')}</FormLabel>
                    <FormControl>
                      <Textarea placeholder={t('pestRisk.environmentalDataPlaceholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="historicalPestData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('pestRisk.historicalDataLabel')}</FormLabel>
                    <FormControl>
                      <Textarea placeholder={t('pestRisk.historicalDataPlaceholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
          <CardFooter className="flex justify-between items-center">
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t('pestRisk.analyzingButton')}...
                </>
              ) : (
                t('pestRisk.identifyButton')
              )}
            </Button>
            {result && (
              <div className="text-sm text-muted-foreground">
                {t('pestRisk.confidence')}: <span className="font-bold text-foreground">{(result.confidenceLevel * 100).toFixed(0)}%</span>
              </div>
            )}
          </CardFooter>
        </form>
      </Form>
      {result && !loading && (
        <CardContent>
          <Alert>
            <Bug className="h-4 w-4" />
            <AlertTitle>{t('pestRisk.analysisComplete')}</AlertTitle>
            <AlertDescription className="prose prose-sm dark:prose-invert max-w-none">
              <h3 className="text-base font-semibold mt-2">{t('pestRisk.riskZonesIdentified')}</h3>
              <p>{result.riskZones}</p>
            </AlertDescription>
          </Alert>
        </CardContent>
      )}
    </Card>
  );
}
