
'use client';

import { useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { User, Mail, Shield, Award, HelpCircle, History, Settings, LogOut } from 'lucide-react';
import { onAuthStateChanged, User as FirebaseUser, signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


export default function ProfilePage() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setName(currentUser.displayName || '');
      } else {
        router.push('/login');
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [router]);

  const handleProfileUpdate = () => {
    // In a real app, you would update the user profile in Firebase Auth
    // For example: updateProfile(auth.currentUser, { displayName: name });
    toast({
      title: "Profile Updated",
      description: "Your information has been successfully saved.",
    });
  }
  
  const handlePasswordChange = () => {
    // In a real app, this would handle the password change logic.
     toast({
      title: "Password Changed",
      description: "Your password has been successfully updated.",
    });
  }

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  }

  if (loading) {
    return <div className="text-center">Loading user profile...</div>;
  }

  if (!user) {
    // This part is mostly for safety, the useEffect should redirect.
    return <div>Please <Link href="/login" className="underline">sign in</Link> to view your profile.</div>;
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <header className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
        <Avatar className="h-24 w-24 border-4 border-primary/20">
          <AvatarImage src={user.photoURL || 'https://source.unsplash.com/100x100/?user-avatar'} alt="User" data-ai-hint="user avatar" />
          <AvatarFallback className="text-3xl">{name.charAt(0) || user.email?.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-3xl font-bold text-center sm:text-left">Hi, {name || user.email}!</h1>
          <p className="text-muted-foreground text-center sm:text-left">Manage your profile, orders, and settings.</p>
        </div>
      </header>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><User /> Edit Profile</CardTitle>
              <CardDescription>Update your personal information.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" value={user.email || ''} disabled />
                 <p className="text-xs text-muted-foreground">Email cannot be changed.</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleProfileUpdate}>Save Changes</Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Shield /> Security</CardTitle>
              <CardDescription>Manage your password and secure your account.</CardDescription>
            </CardHeader>
            <CardContent>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline">Change Password</Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Change Your Password</AlertDialogTitle>
                      <AlertDialogDescription>
                        Enter your current and new password below.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <div className="space-y-4 py-4">
                       <div className="space-y-2">
                          <Label htmlFor="current-password">Current Password</Label>
                          <Input id="current-password" type="password" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="new-password">New Password</Label>
                          <Input id="new-password" type="password" />
                        </div>
                    </div>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={handlePasswordChange}>Save new password</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="bg-gradient-to-br from-yellow-400 to-amber-500 text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Award /> Orda Gold</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="opacity-90 mb-4">You are not a member. Upgrade for free delivery and exclusive deals!</p>
              <Button className="w-full bg-white text-amber-600 hover:bg-white/90">Upgrade to Gold</Button>
            </CardContent>
          </Card>
           <Card>
              <CardHeader>
                <CardTitle>Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                <Button variant="ghost" className="w-full justify-start gap-2" asChild>
                  <Link href="/track-order"><History className="h-4 w-4"/> Order History</Link>
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-2" asChild>
                   <Link href="/settings"><Settings className="h-4 w-4"/> Account Settings</Link>
                </Button>
                 <Button variant="ghost" className="w-full justify-start gap-2" asChild>
                   <Link href="/help"><HelpCircle className="h-4 w-4"/> Help & Support</Link>
                </Button>
                 <Separator className="my-2"/>
                 <Button variant="ghost" className="w-full justify-start gap-2 text-destructive hover:text-destructive" onClick={handleLogout}>
                   <LogOut className="h-4 w-4"/> Log Out
                </Button>
              </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
