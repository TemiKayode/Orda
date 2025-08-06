
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { MapPin, User, Phone, Package, ArrowRight, MessageSquare, Navigation } from 'lucide-react';
import Image from 'next/image';


// Mock data for a single order, in a real app this would be fetched based on the [id] param
const mockOrderDetails = {
    id: 'TASK789',
    pickup: {
        vendor: "Mama's Kitchen",
        address: "123 Adetokunbo Ademola St, Victoria Island, Lagos",
        contactName: "Mama Funke",
        contactPhone: "08012345678",
        items: [
            { name: "Jollof Rice", quantity: 2 },
            { name: "Suya", quantity: 1 }
        ]
    },
    dropoff: {
        address: "55B Adeyemo Alakija St, Victoria Island, Lagos",
        contactName: "Bade Thompson",
        contactPhone: "09087654321",
        notes: "Please call when you are outside. The doorbell is broken."
    },
    earnings: 2500
}

const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);
}

export default function RiderOrderDetailsPage({ params }: { params: { id: string } }) {

  return (
    <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Pickup Details</CardTitle>
                    <CardDescription>From {mockOrderDetails.pickup.vendor}</CardDescription>
                </CardHeader>
                 <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                        <MapPin className="h-5 w-5 mt-1 text-primary"/>
                        <div>
                            <p className="font-semibold">Address</p>
                            <p className="text-muted-foreground">{mockOrderDetails.pickup.address}</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-3">
                        <User className="h-5 w-5 mt-1 text-primary"/>
                        <div>
                            <p className="font-semibold">Contact Name</p>
                            <p className="text-muted-foreground">{mockOrderDetails.pickup.contactName}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <Phone className="h-5 w-5 mt-1 text-primary"/>
                        <div>
                            <p className="font-semibold">Contact Phone</p>
                            <p className="text-muted-foreground">{mockOrderDetails.pickup.contactPhone}</p>
                        </div>
                    </div>
                     <Separator />
                     <div className="flex items-start gap-3">
                        <Package className="h-5 w-5 mt-1 text-primary"/>
                        <div>
                            <p className="font-semibold">Items to Pick Up</p>
                             <ul className="list-disc list-inside text-muted-foreground">
                                {mockOrderDetails.pickup.items.map(item => (
                                    <li key={item.name}>{item.name} (x{item.quantity})</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>Drop-off Details</CardTitle>
                </CardHeader>
                 <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                        <MapPin className="h-5 w-5 mt-1 text-destructive"/>
                        <div>
                            <p className="font-semibold">Address</p>
                            <p className="text-muted-foreground">{mockOrderDetails.dropoff.address}</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-3">
                        <User className="h-5 w-5 mt-1 text-destructive"/>
                        <div>
                            <p className="font-semibold">Recipient Name</p>
                            <p className="text-muted-foreground">{mockOrderDetails.dropoff.contactName}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <Phone className="h-5 w-5 mt-1 text-destructive"/>
                        <div>
                            <p className="font-semibold">Recipient Phone</p>
                            <p className="text-muted-foreground">{mockOrderDetails.dropoff.contactPhone}</p>
                        </div>
                    </div>
                     <Separator />
                     <div>
                        <p className="font-semibold">Delivery Notes</p>
                        <p className="text-muted-foreground">{mockOrderDetails.dropoff.notes}</p>
                     </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Task Actions</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     <Button variant="outline" className="w-full justify-center gap-2">
                        <MessageSquare /> Message Customer
                     </Button>
                     <Button className="w-full justify-center gap-2">
                        <Navigation /> Open in Maps
                    </Button>
                    <Button variant="secondary" className="w-full sm:col-span-2">Mark as Picked Up</Button>
                    <Button variant="destructive" className="w-full sm:col-span-2">Report an Issue</Button>
                </CardContent>
            </Card>

        </div>
        <div className="sticky top-20">
             <Card>
                <CardHeader>
                    <CardTitle>Live Map</CardTitle>
                    <CardDescription>Route from pickup to drop-off.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-80 bg-muted rounded-md relative overflow-hidden">
                       <Image src="https://source.unsplash.com/800x600/?map,route" alt="Map" layout="fill" objectFit="cover" data-ai-hint="map route" />
                        <div className="absolute top-5 left-5 bg-background p-2 rounded-md shadow-lg flex items-center gap-2">
                            <MapPin className="h-5 w-5 text-primary" />
                            <span className="font-semibold">Pickup</span>
                        </div>
                        <div className="absolute bottom-5 right-5 bg-background p-2 rounded-md shadow-lg flex items-center gap-2">
                            <MapPin className="h-5 w-5 text-destructive" />
                            <span className="font-semibold">Drop-off</span>
                        </div>
                    </div>
                    <div className="mt-4 p-4 bg-primary/10 rounded-lg text-center">
                        <p className="text-sm text-muted-foreground">This Trip's Earnings</p>
                        <p className="text-3xl font-bold text-primary">{formatPrice(mockOrderDetails.earnings)}</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
