
import { AlertTriangle, Droplets, Bug } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useTranslation } from '@/hooks/use-translation';

const alertKeys = [
  {
    id: 1,
    icon: AlertTriangle,
    titleKey: 'anomalyAlerts.alerts.0.title',
    descriptionKey: 'anomalyAlerts.alerts.0.description',
    fieldKey: 'anomalyAlerts.alerts.0.field',
    priorityKey: 'anomalyAlerts.priority.high',
    color: 'text-destructive',
  },
  {
    id: 2,
    icon: Droplets,
    titleKey: 'anomalyAlerts.alerts.1.title',
    descriptionKey: 'anomalyAlerts.alerts.1.description',
    fieldKey: 'anomalyAlerts.alerts.1.field',
    priorityKey: 'anomalyAlerts.priority.medium',
    color: 'text-yellow-500',
  },
  {
    id: 3,
    icon: Bug,
    titleKey: 'anomalyAlerts.alerts.2.title',
    descriptionKey: 'anomalyAlerts.alerts.2.description',
    fieldKey: 'anomalyAlerts.alerts.2.field',
    priorityKey: 'anomalyAlerts.priority.medium',
    color: 'text-yellow-500',
  },
];

export function AnomalyAlerts() {
    const { t } = useTranslation();
  return (
    <Card className="h-full glass-effect">
      <CardHeader>
        <CardTitle>{t('anomalyAlerts.title')}</CardTitle>
        <CardDescription>{t('anomalyAlerts.description')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {alertKeys.map((alert) => (
          <div key={alert.id} className="flex items-start gap-4">
            <div className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10`}>
                <alert.icon className={`h-5 w-5 shrink-0 ${t(alert.priorityKey) === t('anomalyAlerts.priority.high') ? 'text-destructive' : 'text-yellow-500'}`} />
            </div>
            <div>
              <p className="font-semibold">{t(alert.titleKey)}</p>
              <p className="text-sm text-muted-foreground">{t(alert.descriptionKey)}</p>
              <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                <span>{t(alert.fieldKey)}</span>
                <span className="text-foreground/30">|</span>
                <span className={`${t(alert.priorityKey) === t('anomalyAlerts.priority.high') ? 'text-destructive' : 'text-yellow-500'}`}>{t(alert.priorityKey)} {t('anomalyAlerts.priority.priority')}</span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
