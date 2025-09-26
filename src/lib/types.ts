export type Exercise = {
  id: string;
  name: string;
  muscleGroup: string;
  equipment: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export type FoodLog = {
  id: string;
  name: string;
  calories: number;
  date: string; // YYYY-MM-DD
};

export type Goals = {
  dailyCalories: number;
  dailyWater: number; // in ml
  targetWeight: number; // in kg
};
