import { ProgressChart } from '@/components/dashboard/progress-chart';
import { WaterTracker } from '@/components/dashboard/water-tracker';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Welcome to Wellspring
        </h1>
        <p className="text-muted-foreground">
          Your personal health and fitness dashboard.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <WaterTracker />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Calorie Progress</CardTitle>
          <CardDescription>
            Your calorie intake over the last 7 days.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ProgressChart />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
