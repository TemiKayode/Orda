
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Loader2, MailCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import type { Provider } from '@supabase/supabase-js';

const GoogleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M21.35 11.1H12.18V13.83H18.67C18.36 17.64 15.19 19.27 12.19 19.27C8.36 19.27 5.03 16.06 5.03 12.24C5.03 8.42 8.36 5.21 12.19 5.21C14.04 5.21 15.33 5.92 16.03 6.57L18.05 4.64C16.35 3.03 14.36 2.16 12.19 2.16C7.22 2.16 3.23 6.16 3.23 11C3.23 15.84 7.22 19.84 12.19 19.84C17.16 19.84 21.55 16.43 21.55 11.33C21.55 10.93 21.45 10.52 21.35 10.1Z"/></svg>

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [signupSuccess, setSignupSuccess] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
          },
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        }
      });

      if (error) throw error;
      
      if (data.user) {
         // Also insert into the public.profiles table
        const { error: profileError } = await supabase
          .from('profiles')
          .insert({ id: data.user.id, full_name: name, email: email });

        if (profileError) throw profileError;
        
        setSignupSuccess(true);
      }

    } catch (error: any) {
      console.error("Supabase Auth Error:", error);
      if (error.name === 'AuthWeakPasswordError') {
         toast({
          variant: "destructive",
          title: "Sign Up Failed",
          description: "Password is too weak. Please use a stronger password.",
        });
      } else {
        toast({
          variant: "destructive",
          title: "Sign Up Failed",
          description: error.message || "An unknown error occurred.",
        });
      }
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

  if (signupSuccess) {
    return (
       <div className="min-h-screen flex items-center justify-center bg-background p-4">
          <Card className="w-full max-w-sm text-center">
            <CardHeader>
               <div className="mx-auto bg-green-100 p-3 rounded-full w-fit">
                <MailCheck className="h-10 w-10 text-green-600" />
              </div>
              <CardTitle className="text-2xl mt-4">Confirm your email</CardTitle>
              <CardDescription>
                We've sent a verification link to <strong>{email}</strong>. Please check your inbox and click the link to activate your account.
              </CardDescription>
            </CardHeader>
            <CardFooter className="flex justify-center">
                <Button asChild>
                    <Link href="/login">Back to Login</Link>
                </Button>
            </CardFooter>
          </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">Create an Account</CardTitle>
        <CardDescription>Join Orda today and get your favorites delivered.</CardDescription>
      </CardHeader>
      <CardContent>
           <form onSubmit={handleSignUp} className="space-y-4">
               <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  placeholder="John Doe" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required 
                />
              </div>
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
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
                 <p className="text-xs text-muted-foreground">
                    Password must be at least 6 characters long.
                </p>
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                 {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {loading ? 'Creating account...' : 'Create Account'}
              </Button>
          </form>
        
        <div className="relative my-6">
          <Separator />
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              Or sign up with
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
            <Button variant="outline" onClick={() => handleOAuthSignIn('google')} disabled={loading}><GoogleIcon /> Google</Button>
        </div>
        
      </CardContent>
      <CardFooter className="flex justify-center">
        <p className="text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Sign In
          </Link>
        </p>
      </CardFooter>
    </Card>
    </div>
  );
}
