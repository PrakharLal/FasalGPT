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
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Soil Condition Summary</CardTitle>
        <CardDescription>Live sensor data from Field A-12.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div>
          <div className="mb-1 flex justify-between items-baseline">
            <span className="text-sm font-medium">{soilData.moisture.label}</span>
            <span className="text-lg font-bold">{soilData.moisture.value}{soilData.moisture.unit}</span>
          </div>
          <Progress value={soilData.moisture.value} aria-label={`${soilData.moisture.label} at ${soilData.moisture.value}%`} />
        </div>
        <div>
          <div className="mb-1 flex justify-between items-baseline">
            <span className="text-sm font-medium">{soilData.ph.label}</span>
            <span className="text-lg font-bold">{soilData.ph.value}</span>
          </div>
          <Progress value={(soilData.ph.value / soilData.ph.range[1]) * 100} aria-label={`${soilData.ph.label} at ${soilData.ph.value}`} />
        </div>
        <div>
          <div className="mb-1 flex justify-between items-baseline">
            <span className="text-sm font-medium">{soilData.nitrogen.label}</span>
            <span className="text-lg font-bold">{soilData.nitrogen.value}{soilData.nitrogen.unit}</span>
          </div>
          <Progress value={soilData.nitrogen.value} aria-label={`${soilData.nitrogen.label} at ${soilData.nitrogen.value}%`} />
        </div>
        <div>
          <div className="mb-1 flex justify-between items-baseline">
            <span className="text-sm font-medium">{soilData.phosphorus.label}</span>
            <span className="text-lg font-bold">{soilData.phosphorus.value}{soilData.phosphorus.unit}</span>
          </div>
          <Progress value={soilData.phosphorus.value} aria-label={`${soilData.phosphorus.label} at ${soilData.phosphorus.value}%`} />
        </div>
        <div>
          <div className="mb-1 flex justify-between items-baseline">
            <span className="text-sm font-medium">{soilData.potassium.label}</span>
            <span className="text-lg font-bold">{soilData.potassium.value}{soilData.potassium.unit}</span>
          </div>
          <Progress value={soilData.potassium.value} aria-label={`${soilData.potassium.label} at ${soilData.potassium.value}%`} />
        </div>
      </CardContent>
    </Card>
  );
}
