
'use client';

import { useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { User, Mail, Shield, Award, HelpCircle, History, Settings } from 'lucide-react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function ProfilePage() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setName(currentUser?.displayName || '');
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleProfileUpdate = () => {
    toast({
      title: "Profile Updated",
      description: "Your information has been saved.",
    });
  }

  if (loading) {
    return <div>Loading user profile...</div>;
  }

  if (!user) {
    return <div>Please <Link href="/login" className="underline">sign in</Link> to view your profile.</div>;
  }

  return (
    <div className="space-y-8">
      <header className="flex items-center space-x-4">
        <Avatar className="h-20 w-20">
          <AvatarImage src={user.photoURL || 'https://placehold.co/100x100.png'} alt="User" data-ai-hint="user avatar" />
          <AvatarFallback>{name.charAt(0) || user.email?.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-3xl font-bold">Hi, {name || user.email}!</h1>
          <p className="text-muted-foreground">Manage your profile, orders, and settings.</p>
        </div>
      </header>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Edit Profile</CardTitle>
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
              </div>
            </CardContent>
            <CardContent>
              <Button onClick={handleProfileUpdate}>Save Changes</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Security</CardTitle>
              <CardDescription>Manage your password and secure your account.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current-password">Current Password</Label>
                <Input id="current-password" type="password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">New Password</Label>
                <Input id="new-password" type="password" />
              </div>
            </CardContent>
             <CardContent>
              <Button>Change Password</Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Award className="text-yellow-500"/> Orda Gold</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">You are not a member. Upgrade for free delivery and exclusive deals!</p>
              <Button className="w-full bg-yellow-500 text-white hover:bg-yellow-600">Upgrade to Gold</Button>
            </CardContent>
          </Card>
           <Card>
              <CardHeader>
                <CardTitle>Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="ghost" className="w-full justify-start gap-2" asChild>
                  <Link href="/track-order"><History /> Order History</Link>
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-2" asChild>
                   <Link href="/settings"><Settings /> Account Settings</Link>
                </Button>
                 <Button variant="ghost" className="w-full justify-start gap-2" asChild>
                   <Link href="/help"><HelpCircle /> Help & Support</Link>
                </Button>
              </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
