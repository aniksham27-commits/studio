'use client';

import { useLocalStorage } from '@/hooks/use-local-storage';
import type { Goals } from '@/lib/types';
import { format } from 'date-fns';
import { GlassWater, Minus, Plus } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

type WaterLog = {
  date: string;
  amount: number; // in ml
};

export function WaterTracker() {
  const today = format(new Date(), 'yyyy-MM-dd');
  const [waterLogs, setWaterLogs] = useLocalStorage<WaterLog[]>('waterLogs', []);
  const [goals] = useLocalStorage<Goals>('goals', {
    dailyCalories: 2000,
    dailyWater: 2000,
    targetWeight: 70,
  });

  const todaysLog = waterLogs.find((log) => log.date === today) || {
    date: today,
    amount: 0,
  };

  const handleWaterChange = (increment: number) => {
    const newAmount = Math.max(0, todaysLog.amount + increment);
    const newLog = { ...todaysLog, amount: newAmount };
    const otherLogs = waterLogs.filter((log) => log.date !== today);
    setWaterLogs([...otherLogs, newLog]);
  };

  const progress = Math.min(
    (todaysLog.amount / goals.dailyWater) * 100,
    100
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <GlassWater className="text-primary" />
          Water Intake
        </CardTitle>
        <CardDescription>
          Log your daily water consumption.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-center">
        <div className="text-4xl font-bold">
          {todaysLog.amount}
          <span className="text-lg text-muted-foreground">
            {' '}
            / {goals.dailyWater} ml
          </span>
        </div>
        <Progress value={progress} aria-label={`${progress.toFixed(0)}% of water goal`} />
      </CardContent>
      <CardFooter className="flex justify-center gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={() => handleWaterChange(-250)}
          aria-label="Decrease water intake by 250ml"
        >
          <Minus />
        </Button>
        <Button
          size="icon"
          onClick={() => handleWaterChange(250)}
          aria-label="Increase water intake by 250ml"
        >
          <Plus />
        </Button>
      </CardFooter>
    </Card>
  );
}
