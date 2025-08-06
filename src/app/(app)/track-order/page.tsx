
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { MapPin, ShoppingBag, Bike, ChefHat, Home, Bell, Flag, UtensilsCrossed } from 'lucide-react';
import Image from 'next/image';

const orderStatuses = [
  { name: 'Pending', icon: <ChefHat className="h-5 w-5" />, progress: 10 },
  { name: 'Preparing', icon: <ChefHat className="h-5 w-5" />, progress: 35 },
  { name: 'Dispatched', icon: <Bike className="h-5 w-5" />, progress: 75 },
  { name: 'Delivered', icon: <Home className="h-5 w-5" />, progress: 100 },
];

// Mock order data
const mockOrder = {
  id: '#ORD12345',
  items: [
    { id: 1, name: 'Jollof Rice', quantity: 2, price: 1500, image: 'https://source.unsplash.com/100x100/?jollof-rice', 'data-ai-hint': 'jollof rice' },
    { id: 2, name: 'Suya', quantity: 1, price: 2500, image: 'https://source.unsplash.com/100x100/?suya-skewers', 'data-ai-hint': 'suya skewers' },
  ],
  vendorName: 'Mama\'s Kitchen',
  total: 5500, // Including delivery
};

const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);
}

export default function TrackOrderPage() {
  const [currentStatusIndex, setCurrentStatusIndex] = useState(0);

  useEffect(() => {
    // Simulate live status updates
    if (currentStatusIndex < orderStatuses.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStatusIndex(prevIndex => prevIndex + 1);
      }, 5000); // Update status every 5 seconds
      return () => clearTimeout(timer);
    }
  }, [currentStatusIndex]);
  
  const currentStatus = orderStatuses[currentStatusIndex];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Track Your Order</h1>
        <p className="text-muted-foreground">Order ID: {mockOrder.id}</p>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="mb-6">
            <div className="relative mb-2 h-10">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-muted rounded-full" />
              <div 
                className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary rounded-full transition-all duration-500" 
                style={{ width: `${currentStatus.progress}%`}}
              />
              <div className="flex justify-between items-center relative">
                  {orderStatuses.map((status, index) => (
                      <div key={status.name} className="flex flex-col items-center">
                          <div className={`h-6 w-6 rounded-full flex items-center justify-center transition-colors duration-500 ${index <= currentStatusIndex ? 'bg-primary' : 'bg-muted border-2'}`}>
                              {index <= currentStatusIndex ? 
                                <div className="h-2 w-2 bg-primary-foreground rounded-full" /> : 
                                null
                              }
                          </div>
                          <p className={`mt-2 text-xs font-medium ${index <= currentStatusIndex ? 'text-primary' : 'text-muted-foreground'}`}>{status.name}</p>
                      </div>
                  ))}
              </div>
            </div>
          </div>
          <p className="text-center text-lg font-semibold animate-pulse">
            Your order is currently: {currentStatus.name}
          </p>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Driver Location</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-80 bg-muted rounded-md relative overflow-hidden">
                   <Image src="https://source.unsplash.com/800x600/?map,route" alt="Map" layout="fill" objectFit="cover" data-ai-hint="map route" />
                    <div className="absolute top-5 left-5 bg-background p-2 rounded-md shadow-lg flex items-center gap-2">
                      <UtensilsCrossed className="h-5 w-5 text-primary" />
                      <span className="font-semibold">{mockOrder.vendorName}</span>
                    </div>
                     <div className="absolute bottom-5 right-5 bg-background p-2 rounded-md shadow-lg flex items-center gap-2">
                      <Flag className="h-5 w-5 text-destructive" />
                      <span className="font-semibold">Your Location</span>
                    </div>
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
                           <Bike className="h-6 w-6 text-primary" />
                        </div>
                    </div>
                </div>
            </CardContent>
          </Card>
           <Card className="mt-8">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Notifications</CardTitle>
              <Button variant="outline" size="sm"><Bell className="mr-2 h-4 w-4"/>Enable Notifications</Button>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Enable push notifications to get real-time updates on your order status without keeping this page open.
              </p>
            </CardContent>
          </Card>
        </div>
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><ShoppingBag />Order Summary</CardTitle>
              <CardDescription>From {mockOrder.vendorName}</CardDescription>
            </CardHeader>
            <CardContent className="divide-y">
                {mockOrder.items.map(item => (
                    <div key={item.id} className="flex items-center justify-between py-3">
                         <div className="flex items-center gap-4">
                            <Image src={item.image} alt={item.name} width={60} height={60} className="rounded-md object-cover" data-ai-hint={item['data-ai-hint']} />
                            <div>
                                <p className="font-semibold">{item.name}</p>
                                <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                            </div>
                        </div>
                        <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                ))}
            </CardContent>
            <CardFooter className="flex flex-col items-start space-y-2">
                <Separator />
                 <div className="w-full flex justify-between font-bold text-lg pt-4">
                    <span>Total Paid</span>
                    <span>{formatPrice(mockOrder.total)}</span>
                </div>
                 <Button variant="outline" className="w-full">Need Help?</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
