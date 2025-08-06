
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Provider } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';

const GoogleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M21.35 11.1H12.18V13.83H18.67C18.36 17.64 15.19 19.27 12.19 19.27C8.36 19.27 5.03 16.06 5.03 12.24C5.03 8.42 8.36 5.21 12.19 5.21C14.04 5.21 15.33 5.92 16.03 6.57L18.05 4.64C16.35 3.03 14.36 2.16 12.19 2.16C7.22 2.16 3.23 6.16 3.23 11C3.23 15.84 7.22 19.84 12.19 19.84C17.16 19.84 21.55 16.43 21.55 11.33C21.55 10.93 21.45 10.52 21.35 10.1Z"/></svg>
const AppleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M19.33 11.45c0-3.3-2.43-4.43-2.58-4.5c-1.8-1.4-3.83-1.6-5.3-.65c-1.63 1.05-2.58 2.8-2.58 4.5s1.18 3.38 2.53 4.4c.5.4 1.1.6 1.7.6c.2 0 .4 0 .6-.05c.2-.05.4-.1.6-.2c.1 0 .2-.05.3-.1c.4-.2.7-.4.9-.7l.1-.1s.35-.45.35-1.5c-1.3-.4-2.2-1.2-2.2-2.4c0-1.4 1.1-2.4 2.8-2.4h.2c1.2 0 2.2.8 2.2 2.1c0 .3 0 .6-.1.9c-.3 1.2-1.1 1.7-1.1 1.7c-.1.1-.1.1-.1.2c0 .1.1.2.1.2s1.43 1.2 3.23 1.2c.1 0 2.2-.1 2.2-3.3M15.42 8.58c.2-.3.3-.6.4-.9c-.6-.7-1.5-1.1-2.6-1.1c-1.2 0-2.3.6-3 1.4c-.1.1-.2.3-.2.4c.1 0 .1 0 .2-.05c.8-.4 1.8-.5 2.8-.1c.1 0 .2.1.3.1s.1-.1.1-.2m-3.5 10.2c.7.9 1.6 1.7 2.8 1.7c1.1 0 1.6-.5 2.4-1.2c-1-.7-2-1.1-3.2-1.1c-1.3 0-2.2.5-3.1 1.2c.4.2.8.5 1.1.8Z"/></svg>;

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
      
      // onAuthStateChange in header will handle redirect
      router.push('/home');

    } catch (error: any) {
      console.error("Supabase Auth Error:", error);
      toast({
        variant: "destructive",
        title: "Sign In Failed",
        description: error.message || "An unknown error occurred.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleOAuthSignIn = async (provider: Provider) => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({ 
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        }
      });
      if (error) throw error;
    } catch (error: any) {
       console.error("Supabase OAuth Error:", error);
      toast({
        variant: "destructive",
        title: "Sign In Failed",
        description: error.message || "An unknown error occurred.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">Welcome Back to Orda</CardTitle>
        <CardDescription>Sign in to continue your culinary journey.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="email">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="email">Email</TabsTrigger>
            <TabsTrigger value="phone">Phone</TabsTrigger>
          </TabsList>
          <form onSubmit={handleSignIn}>
            <TabsContent value="email" className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="you@example.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                    <Link href="#" className="text-sm text-primary hover:underline">
                        Forgot Password?
                    </Link>
                </div>
                <div className="relative">
                  <Input 
                    id="password" 
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </TabsContent>
          </form>
          <TabsContent value="phone" className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="+234..." />
            </div>
            <Button className="w-full" disabled={loading}>
              {loading ? 'Sending OTP...' : 'Send OTP'}
            </Button>
          </TabsContent>
        </Tabs>
        
        <div className="relative my-6">
          <Separator />
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              Or continue with
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" onClick={() => handleOAuthSignIn('google')} disabled={loading}><GoogleIcon /> Google</Button>
            <Button variant="outline" onClick={() => handleOAuthSignIn('apple')} disabled={loading}><AppleIcon /> Apple</Button>
        </div>
        
      </CardContent>
      <CardFooter className="flex justify-center">
        <p className="text-sm text-muted-foreground">
          Don't have an account?{' '}
          <Link href="/signup" className="font-semibold text-primary hover:underline">
            Sign Up
          </Link>
        </p>
      </CardFooter>
    </Card>
    </div>
  );
}
