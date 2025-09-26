import type { Exercise } from './types';

export const EXERCISES: Exercise[] = [
  {
    id: 'push-ups',
    name: 'Push-ups',
    muscleGroup: 'Chest, Shoulders, Triceps',
    equipment: 'Bodyweight',
    description:
      'A classic bodyweight exercise that builds upper body strength. Keep your body in a straight line.',
    imageUrl: 'https://picsum.photos/seed/pushups/600/400',
    imageHint: 'person fitness',
  },
  {
    id: 'squats',
    name: 'Squats',
    muscleGroup: 'Quads, Glutes, Hamstrings',
    equipment: 'Bodyweight',
    description:
      'A fundamental lower body exercise that strengthens legs and glutes. Keep your chest up and back straight.',
    imageUrl: 'https://picsum.photos/seed/squats/600/400',
    imageHint: 'person fitness',
  },
  {
    id: 'bicep-curls',
    name: 'Bicep Curls',
    muscleGroup: 'Biceps',
    equipment: 'Dumbbells',
    description:
      'An isolation exercise that targets the biceps. Can be done standing or seated.',
    imageUrl: 'https://picsum.photos/seed/bicepcurls/600/400',
    imageHint: 'person fitness',
  },
  {
    id: 'lunges',
    name: 'Lunges',
    muscleGroup: 'Quads, Glutes, Hamstrings',
    equipment: 'Bodyweight',
    description:
      'An excellent exercise for improving balance, coordination, and lower body strength.',
    imageUrl: 'https://picsum.photos/seed/lunges/600/400',
    imageHint: 'person fitness',
  },
  {
    id: 'plank',
    name: 'Plank',
    muscleGroup: 'Core, Abs, Back',
    equipment: 'Bodyweight',
    description:
      'An isometric core strength exercise that involves maintaining a position similar to a push-up for the maximum possible time.',
    imageUrl: 'https://picsum.photos/seed/plank/600/400',
    imageHint: 'person fitness',
  },
  {
    id: 'jumping-jacks',
    name: 'Jumping Jacks',
    muscleGroup: 'Full Body',
    equipment: 'Bodyweight',
    description:
      'A full-body exercise that can be done almost anywhere. Great for warm-ups and cardio.',
    imageUrl: 'https://picsum.photos/seed/jumpingjacks/600/400',
    imageHint: 'person fitness',
  },
];
