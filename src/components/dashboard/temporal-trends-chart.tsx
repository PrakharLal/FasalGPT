'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from '@/components/ui/chart';

const chartData = [
  { month: 'January', ndvi: 0.62 },
  { month: 'February', ndvi: 0.65 },
  { month: 'March', ndvi: 0.70 },
  { month: 'April', ndvi: 0.78 },
  { month: 'May', ndvi: 0.82 },
  { month: 'June', ndvi: 0.85 },
];

const chartConfig = {
  ndvi: {
    label: 'NDVI',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export function TemporalTrendsChart() {
  return (
    <Card className="glass-effect">
      <CardHeader>
        <CardTitle>Temporal Trends</CardTitle>
        <CardDescription>NDVI - Past 6 Months</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <BarChart accessibilityLayer data={chartData}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
              <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                domain={[0.5, 0.9]}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="line" />}
              />
              <Bar dataKey="ndvi" fill="hsl(var(--primary))" radius={4} />
            </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
