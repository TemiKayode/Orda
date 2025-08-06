import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TriangleAlert } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
            <TriangleAlert className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold mt-4">404 - Page Not Found</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-6">
            Oops! It seems like the page you were looking for has taken a detour.
          </p>
          <Button asChild>
            <Link href="/browse">Go to Homepage</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
