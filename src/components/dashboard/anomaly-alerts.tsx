import { AlertTriangle, Droplets, Bug } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const alerts = [
  {
    id: 1,
    icon: AlertTriangle,
    title: 'High Nitrogen Stress',
    description: 'Field A-12 shows signs of high nitrogen stress.',
    field: 'Field A-12',
    priority: 'High',
    color: 'text-destructive',
  },
  {
    id: 2,
    icon: Droplets,
    title: 'Low Soil Moisture',
    description: 'Zone 3 in Field B-7 requires immediate irrigation.',
    field: 'Field B-7',
    priority: 'Medium',
    color: 'text-yellow-500',
  },
  {
    id: 3,
    icon: Bug,
    title: 'Pest Alert: Aphids',
    description: 'Favorable conditions for aphid infestation detected.',
    field: 'North Sector',
    priority: 'Medium',
    color: 'text-yellow-500',
  },
];

export function AnomalyAlerts() {
  return (
    <Card className="h-full glass-effect">
      <CardHeader>
        <CardTitle>Anomaly Alerts</CardTitle>
        <CardDescription>Priority notifications for your fields.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {alerts.map((alert) => (
          <div key={alert.id} className="flex items-start gap-4">
            <div className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10`}>
                <alert.icon className={`h-5 w-5 shrink-0 ${alert.priority === 'High' ? 'text-destructive' : 'text-yellow-500'}`} />
            </div>
            <div>
              <p className="font-semibold">{alert.title}</p>
              <p className="text-sm text-muted-foreground">{alert.description}</p>
              <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                <span>{alert.field}</span>
                <span className="text-foreground/30">|</span>
                <span className={`${alert.priority === 'High' ? 'text-destructive' : 'text-yellow-500'}`}>{alert.priority} Priority</span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
