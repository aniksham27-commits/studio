'use client';

import { useState } from 'react';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function BmiCalculatorPage() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [unitSystem, setUnitSystem] = useState('metric');
  const [bmi, setBmi] = useState<number | null>(null);
  const [bmiCategory, setBmiCategory] = useState('');

  const calculateBmi = (e: React.FormEvent) => {
    e.preventDefault();
    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (h > 0 && w > 0) {
      let bmiValue;
      if (unitSystem === 'metric') {
        // height in cm, weight in kg
        bmiValue = w / (h / 100) ** 2;
      } else {
        // height in inches, weight in lbs
        bmiValue = (w / h ** 2) * 703;
      }
      setBmi(bmiValue);
      setBmiCategory(getBmiCategory(bmiValue));
    }
  };

  const getBmiCategory = (bmi: number) => {
    if (bmi < 18.5) return 'Underweight';
    if (bmi >= 18.5 && bmi < 24.9) return 'Normal weight';
    if (bmi >= 25 && bmi < 29.9) return 'Overweight';
    return 'Obesity';
  };
  
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Underweight': return 'text-blue-500';
      case 'Normal weight': return 'text-green-500';
      case 'Overweight': return 'text-yellow-500';
      case 'Obesity': return 'text-red-500';
      default: return '';
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>BMI Calculator</CardTitle>
          <CardDescription>
            Calculate your Body Mass Index (BMI).
          </CardDescription>
        </CardHeader>
        <form onSubmit={calculateBmi}>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="unit-system">Unit System</Label>
              <Select value={unitSystem} onValueChange={setUnitSystem}>
                <SelectTrigger id="unit-system">
                  <SelectValue placeholder="Select unit system" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="metric">Metric (cm, kg)</SelectItem>
                  <SelectItem value="imperial">Imperial (in, lbs)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="weight">
                Weight ({unitSystem === 'metric' ? 'kg' : 'lbs'})
              </Label>
              <Input
                id="weight"
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder={unitSystem === 'metric' ? 'e.g., 70' : 'e.g., 154'}
                required
              />
            </div>
            <div>
              <Label htmlFor="height">
                Height ({unitSystem === 'metric' ? 'cm' : 'in'})
              </Label>
              <Input
                id="height"
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder={
                  unitSystem === 'metric' ? 'e.g., 175' : 'e.g., 69'
                }
                required
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full">Calculate BMI</Button>
          </CardFooter>
        </form>
      </Card>

      {bmi && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Your Result</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-4xl font-bold">{bmi.toFixed(1)}</p>
            <p className={`text-xl font-semibold ${getCategoryColor(bmiCategory)}`}>
              {bmiCategory}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
