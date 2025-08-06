
'use client';

import { useState, useEffect, useRef } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { User, Shield, Award, HelpCircle, History, Settings, LogOut, Upload } from 'lucide-react';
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
} from "@/components/ui/alert-dialog";
import { supabase } from '@/lib/supabase';


export default function ProfilePage() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userData, setUserData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        // Fetch profile from Supabase
        const fetchProfile = async () => {
          const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', currentUser.uid)
            .single();

          if (error) {
            console.error('Error fetching profile:', error);
          } else {
            setUserData(data);
          }
          setLoading(false);
        };
        fetchProfile();
      } else {
        router.push('/login');
        setLoading(false);
      }
    });
    return () => unsubscribeAuth();
  }, [router]);

  const handlePasswordChange = () => {
     toast({
      title: "Password Changed",
      description: "Your password has been successfully updated.",
    });
  }

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  }

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !user) return;

    setUploading(true);
    const fileName = `${user.uid}-${Date.now()}.jpg`;
    
    try {
      const { data, error } = await supabase
        .storage
        .from('user-uploads') 
        .upload(fileName, file);

      if (error) {
        throw error;
      }

      const { data: { publicUrl } } = supabase
        .storage
        .from('user-uploads')
        .getPublicUrl(fileName);

      const { error: updateError } = await supabase
        .from('profiles')
        .update({ avatar_url: publicUrl })
        .eq('id', user.uid);

      if (updateError) throw updateError;
      
      // Refresh user data
      setUserData((prev: any) => ({ ...prev, avatar_url: publicUrl }));

      toast({
        title: 'Avatar Updated',
        description: 'Your new profile picture has been saved.',
      });

    } catch (error: any) {
      console.error('Upload error:', error);
       toast({
        variant: "destructive",
        title: "Upload Failed",
        description: error.message || "Could not upload your image.",
      });
    } finally {
        setUploading(false);
    }
  }


  if (loading) {
    return <div className="text-center">Loading user profile...</div>;
  }

  if (!user) {
    return <div>Please <Link href="/login" className="underline">sign in</Link> to view your profile.</div>;
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <header className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
        <div className="relative group">
            <Avatar className="h-24 w-24 border-4 border-primary/20">
                <AvatarImage src={userData?.avatar_url || 'https://placehold.co/100x100.png'} alt="User" data-ai-hint="user avatar" />
                <AvatarFallback className="text-3xl">{userData?.full_name?.charAt(0) || user.email?.charAt(0)}</AvatarFallback>
            </Avatar>
             <div 
                className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                onClick={handleAvatarClick}
             >
                <Upload className="h-8 w-8 text-white" />
                <Input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleImageUpload}
                    className="hidden"
                    accept="image/*"
                    disabled={uploading}
                />
            </div>
             {uploading && <div className="absolute inset-0 bg-black/70 flex items-center justify-center rounded-full"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div></div>}
        </div>
        <div>
          <h1 className="text-3xl font-bold text-center sm:text-left">Hi, {userData?.full_name || user.email}!</h1>
          <p className="text-muted-foreground text-center sm:text-left">Manage your profile, orders, and settings.</p>
        </div>
      </header>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><User /> Your Profile</CardTitle>
              <CardDescription>This is your personal information.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={userData?.full_name || ''} disabled />
                 <p className="text-xs text-muted-foreground">Full name cannot be changed.</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" value={user.email || ''} disabled />
                 <p className="text-xs text-muted-foreground">Email cannot be changed.</p>
              </div>
            </CardContent>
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
