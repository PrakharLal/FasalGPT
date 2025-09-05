import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';

export function SpectralHealthMap() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Spectral Health Map</CardTitle>
        <CardDescription>Field A-12 - Updated 5 minutes ago</CardDescription>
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
        <div className="flex w-full items-center justify-end gap-x-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-500" />
            <span>Stressed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-yellow-500" />
            <span>Moderate</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-green-500" />
            <span>Healthy</span>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
