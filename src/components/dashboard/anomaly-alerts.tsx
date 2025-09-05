import { AlertTriangle, Droplets, Wind } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const alerts = [
  {
    id: 1,
    icon: AlertTriangle,
    title: 'High Nitrogen Stress Detected',
    description: 'Field A-12 shows signs of high nitrogen stress. Consider reducing fertilizer application.',
    field: 'Field A-12',
    priority: 'High',
    color: 'text-red-500',
  },
  {
    id: 2,
    icon: Droplets,
    title: 'Low Soil Moisture',
    description: 'Zone 3 in Field B-7 requires immediate irrigation. Moisture levels are critically low.',
    field: 'Field B-7',
    priority: 'Medium',
    color: 'text-yellow-500',
  },
  {
    id: 3,
    icon: Wind,
    title: 'Pest Alert: Aphids',
    description: 'Conditions are favorable for aphid infestation in the northern fields. Scout and prepare for treatment.',
    field: 'North Sector',
    priority: 'Medium',
    color: 'text-yellow-500',
  },
];

export function AnomalyAlerts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Anomaly Alerts</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {alerts.map((alert) => (
          <div key={alert.id} className="flex items-start gap-4">
            <alert.icon className={`mt-1 h-5 w-5 shrink-0 ${alert.color}`} />
            <div>
              <p className="font-semibold">{alert.title}</p>
              <p className="text-sm text-muted-foreground">{alert.description}</p>
              <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                <span>{alert.field}</span>
                <span className="text-foreground/30">|</span>
                <span>{alert.priority} Priority</span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
