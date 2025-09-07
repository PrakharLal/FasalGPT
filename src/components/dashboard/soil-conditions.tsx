
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useTranslation } from '@/hooks/use-translation';

const soilDataKeys = {
  moisture: { value: 65, labelKey: 'soilConditions.nutrients.moisture', unit: '%' },
  ph: { value: 6.8, labelKey: 'soilConditions.nutrients.ph', range: [0, 14] },
  nitrogen: { value: 78, labelKey: 'soilConditions.nutrients.nitrogen', unit: '%' },
  phosphorus: { value: 62, labelKey: 'soilConditions.nutrients.phosphorus', unit: '%' },
  potassium: { value: 71, labelKey: 'soilConditions.nutrients.potassium', unit: '%' },
};

export function SoilConditions() {
    const { t } = useTranslation();
  return (
    <Card className="h-full glass-effect">
      <CardHeader>
        <CardTitle>{t('soilConditions.title')}</CardTitle>
        <CardDescription>{t('soilConditions.description')}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {Object.values(soilDataKeys).map((nutrient) => (
          <div key={nutrient.labelKey}>
            <div className="mb-1 flex justify-between items-baseline">
              <span className="text-sm font-medium">{t(nutrient.labelKey)}</span>
              <span className="text-lg font-bold">{nutrient.value}{nutrient.unit}</span>
            </div>
            <Progress value={nutrient.range ? (nutrient.value / nutrient.range[1]) * 100 : nutrient.value} aria-label={`${t(nutrient.labelKey)} at ${nutrient.value}${nutrient.unit || ''}`} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
