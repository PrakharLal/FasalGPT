import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

const soilData = {
  moisture: { value: 65, label: 'Moisture', unit: '%' },
  ph: { value: 6.8, label: 'pH Level', range: [0, 14] },
  nitrogen: { value: 78, label: 'Nitrogen (N)', unit: '%' },
  phosphorus: { value: 62, label: 'Phosphorus (P)', unit: '%' },
  potassium: { value: 71, label: 'Potassium (K)', unit: '%' },
};

export function SoilConditions() {
  return (
    <Card className="h-full glass-effect">
      <CardHeader>
        <CardTitle>Soil Condition Summary</CardTitle>
        <CardDescription>Live sensor data from Field A-12.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {Object.values(soilData).map((nutrient) => (
          <div key={nutrient.label}>
            <div className="mb-1 flex justify-between items-baseline">
              <span className="text-sm font-medium">{nutrient.label}</span>
              <span className="text-lg font-bold">{nutrient.value}{nutrient.unit}</span>
            </div>
            <Progress value={nutrient.range ? (nutrient.value / nutrient.range[1]) * 100 : nutrient.value} aria-label={`${nutrient.label} at ${nutrient.value}${nutrient.unit || ''}`} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
