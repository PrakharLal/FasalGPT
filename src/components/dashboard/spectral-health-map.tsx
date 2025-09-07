
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useTranslation } from '@/hooks/use-translation';

export function SpectralHealthMap() {
    const { t } = useTranslation();
  return (
    <Card className="glass-effect">
      <CardHeader>
        <CardTitle>{t('spectralHealthMap.title')}</CardTitle>
        <CardDescription>{t('spectralHealthMap.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border">
          <Image
            src="https://picsum.photos/1200/750"
            alt="Spectral health map of a field"
            fill
            className="object-cover"
            data-ai-hint="satellite indian farm"
          />
        </div>
      </CardContent>
      <CardFooter>
        <div className="flex w-full items-center justify-end gap-x-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Badge className="h-4 w-4 border-red-500 bg-red-500/30" />
            <span>{t('spectralHealthMap.legend.stressed')}</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="h-4 w-4 border-yellow-500 bg-yellow-500/30" />
            <span>{t('spectralHealthMap.legend.moderate')}</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="h-4 w-4 border-green-500 bg-green-500/30" />
            <span>{t('spectralHealthMap.legend.healthy')}</span>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
