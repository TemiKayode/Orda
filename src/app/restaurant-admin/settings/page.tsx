
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

export default function RestaurantSettingsPage() {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold">Restaurant Settings</h1>

            <Card>
                <CardHeader>
                    <CardTitle>Restaurant Profile</CardTitle>
                    <CardDescription>Update your restaurant's public information.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="restaurant-name">Restaurant Name</Label>
                        <Input id="restaurant-name" defaultValue="Mama's Kitchen" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="restaurant-description">Description</Label>
                        <Textarea id="restaurant-description" defaultValue="The best Nigerian food in town. A taste of home." />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="restaurant-address">Address</Label>
                        <Input id="restaurant-address" defaultValue="123 Adetokunbo Ademola St, VI" />
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Operating Hours</CardTitle>
                    <CardDescription>Let customers know when you are open.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => (
                         <div key={day} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                            <Label htmlFor={day} className="font-medium">{day}</Label>
                            <div className="flex items-center gap-2">
                                <Input type="time" defaultValue="09:00" />
                                <span>-</span>
                                <Input type="time" defaultValue="21:00" />
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Store Settings</CardTitle>
                    <CardDescription>Manage how your store operates on Orda.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                        <div>
                            <Label htmlFor="accepting-orders" className="font-medium">Accepting Orders</Label>
                            <p className="text-sm text-muted-foreground">Toggle to temporarily stop receiving new orders.</p>
                        </div>
                        <Switch id="accepting-orders" defaultChecked />
                    </div>
                </CardContent>
            </Card>

            <div className="flex justify-end">
                <Button>Save Changes</Button>
            </div>

        </div>
    )
}
