
'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Toaster } from '@/components/ui/toaster';
import { Label } from '@/components/ui/label';
import { LogOut, User } from 'lucide-react';
import Link from 'next/link';


function RiderHeader() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center justify-between">
                <Link href="/rider/dashboard" className="flex items-center space-x-2">
                    <span className="font-bold text-primary text-lg">Orda Rider</span>
                </Link>
                <div className="flex items-center gap-4">
                     <div className="flex items-center space-x-2">
                        <Switch id="online-status" />
                        <Label htmlFor="online-status" className="text-sm font-medium">Online</Label>
                    </div>
                    <Link href="/rider/profile">
                        <Avatar className="h-9 w-9">
                             <AvatarImage src="https://source.unsplash.com/100x100/?delivery-rider" alt="Rider" data-ai-hint="delivery rider" />
                            <AvatarFallback>R</AvatarFallback>
                        </Avatar>
                    </Link>
                     <Button variant="ghost" size="icon">
                        <LogOut className="h-5 w-5"/>
                    </Button>
                </div>
            </div>
        </header>
    )
}

export default function RiderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-muted/40">
      <RiderHeader />
      <main className="flex-1 container mx-auto p-4">{children}</main>
      <Toaster />
    </div>
  );
}
