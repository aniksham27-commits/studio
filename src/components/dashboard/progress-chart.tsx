'use client';

import { useLocalStorage } from '@/hooks/use-local-storage';
import type { FoodLog } from '@/lib/types';
import { subDays, format } from 'date-fns';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';

export function ProgressChart() {
  const [foodLogs] = useLocalStorage<FoodLog[]>('foodLogs', []);

  const chartData = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), i);
    const formattedDate = format(date, 'yyyy-MM-dd');
    const dayName = format(date, 'eee');
    const totalCalories = foodLogs
      .filter((log) => log.date === formattedDate)
      .reduce((sum, log) => sum + log.calories, 0);

    return {
      date: dayName,
      calories: totalCalories,
    };
  }).reverse();

  return (
    <ChartContainer config={{}} className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
          aria-label="Calorie intake chart over the last 7 days"
        >
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="date"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
          />
          <YAxis />
          <Tooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <Bar
            dataKey="calories"
            fill="var(--color-chart-1)"
            radius={8}
            aria-label="Calories"
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
