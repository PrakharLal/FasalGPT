import { Header } from '@/components/layout/header';
import { SpectralHealthMap } from '@/components/dashboard/spectral-health-map';
import { TemporalTrendsChart } from '@/components/dashboard/temporal-trends-chart';
import { AnomalyAlerts } from '@/components/dashboard/anomaly-alerts';
import { SoilConditions } from '@/components/dashboard/soil-conditions';
import { VegetationStressCard } from '@/components/dashboard/vegetation-stress-card';
import { PestRiskZonesCard } from '@/components/dashboard/pest-risk-zones-card';
import { Hero } from '@/components/layout/hero';

export default function Home() {
  return (
    <div className="flex min-h-dvh w-full flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            <div className="xl:col-span-3">
              <SpectralHealthMap />
            </div>
            <div className="xl:col-span-1">
              <AnomalyAlerts />
            </div>
            <div className="md:col-span-2 xl:col-span-2">
              <TemporalTrendsChart />
            </div>
            <div className="md:col-span-2 xl:col-span-2">
              <SoilConditions />
            </div>
            <div className="xl:col-span-4">
              <VegetationStressCard />
            </div>
            <div className="xl:col-span-4">
              <PestRiskZonesCard />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
