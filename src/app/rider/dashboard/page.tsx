
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Bell, Bike, CheckCircle2, DollarSign, List, Map, MapPin, Star, XCircle } from 'lucide-react';
import Link from 'next/link';

const mockTasks = [
    {
        id: 'TASK789',
        type: 'Pickup',
        vendor: 'Mama\'s Kitchen',
        address: '123 Adetokunbo Ademola St, VI',
        status: 'New'
    },
    {
        id: 'TASK790',
        type: 'Pickup',
        vendor: 'Quick Parcel',
        address: '456 Allen Avenue, Ikeja',
        status: 'New'
    }
]

export default function RiderDashboardPage() {
  return (
    <div className="space-y-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">₦45,231.89</div>
                    <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Completed Deliveries</CardTitle>
                    <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">+235</div>
                    <p className="text-xs text-muted-foreground">in the last 30 days</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">My Rating</CardTitle>
                    <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">4.8/5.0</div>
                    <p className="text-xs text-muted-foreground">Based on 150 reviews</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Tasks</CardTitle>
                    <Bike className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">1</div>
                    <p className="text-xs text-muted-foreground">1 pickup, 0 drop-off</p>
                </CardContent>
            </Card>
        </div>

        <div>
            <h2 className="text-2xl font-bold mb-4">New Tasks</h2>
            <div className="space-y-4">
                {mockTasks.length > 0 ? (
                    mockTasks.map(task => (
                        <Card key={task.id}>
                            <CardHeader>
                                <CardTitle className="flex justify-between items-center">
                                    <span>Pickup from {task.vendor}</span>
                                    <span className="text-sm font-medium bg-green-100 text-green-800 px-2 py-1 rounded-full">{task.status}</span>
                                </CardTitle>
                                <CardDescription className="flex items-center gap-2 pt-2">
                                    <MapPin className="h-4 w-4" />
                                    {task.address}
                                </CardDescription>
                            </CardHeader>
                            <CardFooter className="flex justify-end gap-2">
                                <Button variant="outline">Reject</Button>
                                <Button asChild>
                                    <Link href={`/rider/orders/${task.id}`}>Accept & View Details</Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    ))
                ) : (
                    <Card className="flex flex-col items-center justify-center p-10">
                         <Bell className="h-12 w-12 text-muted-foreground" />
                         <h3 className="text-xl font-semibold mt-4">No New Tasks</h3>
                         <p className="text-muted-foreground mt-1">You'll be notified when a new delivery task is available.</p>
                    </Card>
                )}
            </div>
        </div>

    </div>
  );
}
