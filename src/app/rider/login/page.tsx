
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Bike, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function RiderLoginPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
        router.push('/rider/dashboard');
        setLoading(false);
    }, 1500);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/40 p-4">
        <Card className="w-full max-w-md">
            <form onSubmit={handleSignIn}>
                <CardHeader className="text-center">
                    <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                    <Bike className="h-12 w-12 text-primary" />
                    </div>
                    <CardTitle className="text-2xl mt-4">Rider Portal</CardTitle>
                    <CardDescription>
                    Sign in to start receiving delivery tasks.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                    <Label htmlFor="email">Email or Rider ID</Label>
                    <Input id="email" type="email" placeholder="rider@example.com" required />
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" required />
                    </div>
                    <Button type="submit" className="w-full" disabled={loading}>
                     {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {loading ? 'Signing in...' : 'Sign In'}
                    </Button>
                </CardContent>
            </form>
        </Card>
    </div>
  );
}
