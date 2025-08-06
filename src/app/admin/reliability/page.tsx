
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldAlert } from 'lucide-react';

export default function ReliabilityPage() {
  return (
    <div className="max-w-4xl mx-auto">
       <div className="flex items-center gap-4 mb-8">
        <ShieldAlert className="h-8 w-8" />
        <h1 className="text-3xl font-bold">Site Reliability</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Error Reporting & Monitoring</CardTitle>
          <CardDescription>This is where an error reporting service like Sentry would be integrated.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Site reliability monitoring is under construction.</p>
        </CardContent>
      </Card>
    </div>
  );
}
