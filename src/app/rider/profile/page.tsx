
'use client'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Bike, FileText, HelpCircle, History, Shield, User, Wallet } from 'lucide-react';


// Mock data for the rider
const riderData = {
    name: "Tunde Adebayo",
    email: "t.adebayo@rider.orda.com",
    phone: "0801 234 5678",
    vehicle: "Honda CB150R",
    plateNumber: "LND 456 AB",
    avatar: "https://source.unsplash.com/100x100/?delivery-rider",
    dataAiHint: "delivery rider"
}

export default function RiderProfilePage() {

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
        <Avatar className="h-24 w-24 border-4 border-primary/20">
          <AvatarImage src={riderData.avatar} alt="User" data-ai-hint={riderData.dataAiHint} />
          <AvatarFallback className="text-3xl">{riderData.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-3xl font-bold text-center sm:text-left">{riderData.name}</h1>
          <p className="text-muted-foreground text-center sm:text-left">Manage your rider profile and vehicle information.</p>
        </div>
      </header>
       <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-8">
           <Card>
                <CardHeader>
                <CardTitle className="flex items-center gap-2"><User /> Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" value={riderData.name} disabled />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" value={riderData.phone} disabled />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" value={riderData.email} disabled />
                </div>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                <CardTitle className="flex items-center gap-2"><Bike /> Vehicle Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="vehicle">Vehicle Model</Label>
                    <Input id="vehicle" value={riderData.vehicle} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="plateNumber">Plate Number</Label>
                    <Input id="plateNumber" value={riderData.plateNumber}/>
                </div>
                </CardContent>
            </Card>
        </div>
         <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                <Button variant="ghost" className="w-full justify-start gap-2" asChild>
                  <a href="#"><Wallet className="h-4 w-4"/> Earnings & Wallet</a>
                </Button>
                 <Button variant="ghost" className="w-full justify-start gap-2" asChild>
                  <a href="#"><History className="h-4 w-4"/> Delivery History</a>
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-2" asChild>
                   <a href="#"><Shield className="h-4 w-4"/> Change Password</a>
                </Button>
                 <Button variant="ghost" className="w-full justify-start gap-2" asChild>
                   <a href="#"><FileText className="h-4 w-4"/> Documents</a>
                </Button>
                 <Button variant="ghost" className="w-full justify-start gap-2" asChild>
                   <a href="#"><HelpCircle className="h-4 w-4"/> Help & Support</a>
                </Button>
              </CardContent>
            </Card>
        </div>
       </div>

    </div>
  );
}
