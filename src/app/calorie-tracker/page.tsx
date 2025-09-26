'use client';

import { useState } from 'react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import type { FoodLog } from '@/lib/types';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Trash2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function CalorieTrackerPage() {
  const [foodLogs, setFoodLogs] = useLocalStorage<FoodLog[]>('foodLogs', []);
  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState('');
  const today = format(new Date(), 'yyyy-MM-dd');

  const handleAddFood = (e: React.FormEvent) => {
    e.preventDefault();
    const newLog: FoodLog = {
      id: new Date().toISOString(),
      name: foodName,
      calories: parseInt(calories, 10),
      date: today,
    };
    setFoodLogs([...foodLogs, newLog]);
    setFoodName('');
    setCalories('');
  };

  const handleDeleteFood = (id: string) => {
    setFoodLogs(foodLogs.filter((log) => log.id !== id));
  };

  const todaysLogs = foodLogs.filter((log) => log.date === today);
  const totalCalories = todaysLogs.reduce((sum, log) => sum + log.calories, 0);

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Log Food</CardTitle>
          <CardDescription>Add a food item you've eaten today.</CardDescription>
        </CardHeader>
        <form onSubmit={handleAddFood}>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="foodName">Food Name</Label>
              <Input
                id="foodName"
                value={foodName}
                onChange={(e) => setFoodName(e.target.value)}
                placeholder="e.g., Apple"
                required
              />
            </div>
            <div>
              <Label htmlFor="calories">Calories</Label>
              <Input
                id="calories"
                type="number"
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                placeholder="e.g., 95"
                required
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full">
              Add Food
            </Button>
          </CardFooter>
        </form>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Today's Log</CardTitle>
          <CardDescription>
            You have consumed a total of {totalCalories} calories today.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {todaysLogs.length > 0 ? (
            <ul className="space-y-4">
              {todaysLogs.map((log) => (
                <li key={log.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{log.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {log.calories} kcal
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteFood(log.id)}
                    aria-label={`Delete ${log.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </li>
              ))}
              <Separator className="my-4" />
              <li className="flex items-center justify-between font-bold">
                <p>Total</p>
                <p>{totalCalories} kcal</p>
              </li>
            </ul>
          ) : (
            <p className="text-center text-muted-foreground">
              No food logged for today.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
