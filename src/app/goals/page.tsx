'use client';

import { useLocalStorage } from '@/hooks/use-local-storage';
import type { Goals } from '@/lib/types';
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
import { useToast } from '@/hooks/use-toast';

export default function GoalsPage() {
  const { toast } = useToast();
  const [goals, setGoals] = useLocalStorage<Goals>('goals', {
    dailyCalories: 2000,
    dailyWater: 2000,
    targetWeight: 70,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGoals(goals); // This triggers the save in useLocalStorage
    toast({
      title: 'Goals Saved!',
      description: 'Your new goals have been saved successfully.',
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setGoals({
      ...goals,
      [e.target.name]: parseInt(e.target.value, 10) || 0,
    });
  };

  return (
    <div className="max-w-lg mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Set Your Goals</CardTitle>
          <CardDescription>
            Define your daily and long-term targets to stay motivated.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="dailyCalories">Daily Calorie Goal</Label>
              <Input
                id="dailyCalories"
                name="dailyCalories"
                type="number"
                value={goals.dailyCalories}
                onChange={handleChange}
                placeholder="e.g., 2000"
              />
              <p className="text-sm text-muted-foreground">
                Set your target daily calorie intake (in kcal).
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="dailyWater">Daily Water Goal</Label>
              <Input
                id="dailyWater"
                name="dailyWater"
                type="number"
                value={goals.dailyWater}
                onChange={handleChange}
                placeholder="e.g., 2000"
              />
              <p className="text-sm text-muted-foreground">
                Set your target daily water intake (in ml).
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="targetWeight">Target Weight</Label>
              <Input
                id="targetWeight"
                name="targetWeight"
                type="number"
                value={goals.targetWeight}
                onChange={handleChange}
                placeholder="e.g., 70"
              />
              <p className="text-sm text-muted-foreground">
                Set your target weight (in kg).
              </p>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full">
              Save Goals
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
