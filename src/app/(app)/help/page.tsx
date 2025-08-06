
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { HelpCircle } from 'lucide-react';

export default function HelpPage() {
  return (
    <div className="max-w-4xl mx-auto">
       <div className="flex items-center gap-4 mb-8">
        <HelpCircle className="h-8 w-8" />
        <h1 className="text-3xl font-bold">Help & Support</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Help & Support</CardTitle>
          <CardDescription>Find answers to your questions.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Help & Support page is under construction.</p>
        </CardContent>
      </Card>
    </div>
  );
}
