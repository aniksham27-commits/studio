'use client';

import { useState } from 'react';
import { EXERCISES } from '@/lib/data';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';

export default function ExerciseLibraryPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredExercises = EXERCISES.filter(
    (exercise) =>
      exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exercise.muscleGroup.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exercise.equipment.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Exercise Library
        </h1>
        <p className="text-muted-foreground">
          Find exercises to build your perfect workout.
        </p>
      </div>

      <Input
        placeholder="Search for an exercise..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="max-w-sm"
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredExercises.map((exercise) => (
          <Card key={exercise.id} className="overflow-hidden">
            <div className="relative h-48 w-full">
              <Image
                src={exercise.imageUrl}
                alt={exercise.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
                data-ai-hint={exercise.imageHint}
              />
            </div>
            <CardHeader>
              <CardTitle>{exercise.name}</CardTitle>
              <div className="flex flex-wrap gap-2 pt-2">
                <Badge variant="secondary">{exercise.muscleGroup}</Badge>
                <Badge variant="outline">{exercise.equipment}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>{exercise.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
