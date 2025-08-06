
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Camera, Package, MapPin, User, Clock, ArrowRight } from 'lucide-react';

export default function SendPackagePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <Package className="h-12 w-12 mx-auto text-primary" />
        <h1 className="text-3xl font-bold mt-4">Send a Package</h1>
        <p className="text-muted-foreground">Get your items delivered quickly and safely across the city.</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Package Details</CardTitle>
          <CardDescription>Please fill in the information below to schedule a pickup.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Addresses */}
          <div className="grid sm:grid-cols-2 gap-4 items-center">
            <div className="space-y-2">
              <Label htmlFor="pickup-address" className="flex items-center gap-2 font-semibold">
                <MapPin className="text-primary" /> Pickup Location
              </Label>
              <Input id="pickup-address" placeholder="Enter pickup address" />
            </div>
             <div className="hidden sm:block text-center pt-8">
                <ArrowRight className="h-6 w-6 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dropoff-address" className="flex items-center gap-2 font-semibold">
                <MapPin className="text-destructive" /> Drop-off Location
              </Label>
              <Input id="dropoff-address" placeholder="Enter drop-off address" />
            </div>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-6">
            {/* Recipient Info */}
            <div className="space-y-4">
               <div className="space-y-2">
                <Label htmlFor="recipient-name" className="flex items-center gap-2 font-semibold">
                    <User /> Recipient's Name
                </Label>
                <Input id="recipient-name" placeholder="e.g., Jane Doe" />
              </div>
               <div className="space-y-2">
                <Label htmlFor="recipient-phone" className="flex items-center gap-2 font-semibold">
                    <User /> Recipient's Phone
                </Label>
                <Input id="recipient-phone" type="tel" placeholder="e.g., 08012345678" />
              </div>
               <div className="space-y-2">
                <Label htmlFor="pickup-time" className="flex items-center gap-2 font-semibold">
                    <Clock /> Pickup Time
                </Label>
                <Input id="pickup-time" placeholder="e.g., Today, 3:00 PM" />
              </div>
            </div>

            {/* Package Info */}
            <div className="space-y-2">
              <Label htmlFor="package-description" className="font-semibold">Package Description</Label>
              <Textarea id="package-description" placeholder="Briefly describe the item(s) being sent. e.g., 'A small box of documents'" rows={5} />
               <Label htmlFor="package-image" className="font-semibold pt-2">Package Image</Label>
               <Button variant="outline" className="w-full justify-center gap-2">
                <Camera /> Upload Image
              </Button>
               <p className="text-xs text-center text-muted-foreground">This feature is coming soon.</p>
            </div>
          </div>

           <div className="pt-4 text-center">
                <Button size="lg" className="w-full max-w-sm h-12 text-lg">
                    Find a Rider
                </Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}

