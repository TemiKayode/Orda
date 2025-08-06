

'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, PlusCircle, Search } from "lucide-react";


const mockRiders = [
    {
        id: 'RIDER001',
        name: 'Tunde Adebayo',
        phone: '08012345678',
        rating: 4.8,
        status: 'Online',
        vehicle: 'Honda CB150R',
        avatar: 'https://source.unsplash.com/100x100/?delivery-rider',
        'data-ai-hint': 'delivery rider'
    },
    {
        id: 'RIDER002',
        name: 'Chiamaka Nwosu',
        phone: '09087654321',
        rating: 4.5,
        status: 'Offline',
        vehicle: 'Bajaj Boxer 150',
        avatar: 'https://source.unsplash.com/100x100/?woman,delivery-rider',
        'data-ai-hint': 'woman delivery rider'
    },
    {
        id: 'RIDER003',
        name: 'Femi Ojo',
        phone: '08123456789',
        rating: 4.9,
        status: 'Delivering',
        vehicle: 'Suzuki Gixxer',
        avatar: 'https://source.unsplash.com/100x100/?male,portrait',
        'data-ai-hint': 'male portrait'
    }
]

export default function AdminRidersPage() {

    return (
        <Card>
            <CardHeader>
                <CardTitle>Manage Riders</CardTitle>
                <CardDescription>View, edit, and manage all registered riders.</CardDescription>
                 <div className="flex justify-between items-center pt-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search riders..." className="pl-10" />
                    </div>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add New Rider
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Rider</TableHead>
                            <TableHead>Contact</TableHead>
                            <TableHead>Vehicle</TableHead>
                            <TableHead>Rating</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead><span className="sr-only">Actions</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {mockRiders.map((rider) => (
                            <TableRow key={rider.id}>
                                <TableCell className="font-medium">
                                    <div className="flex items-center gap-3">
                                        <Avatar>
                                            <AvatarImage src={rider.avatar} data-ai-hint={rider['data-ai-hint']} />
                                            <AvatarFallback>{rider.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p>{rider.name}</p>
                                            <p className="text-xs text-muted-foreground">{rider.id}</p>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>{rider.phone}</TableCell>
                                <TableCell>{rider.vehicle}</TableCell>
                                <TableCell>{rider.rating.toFixed(1)}</TableCell>
                                <TableCell>
                                    <Badge variant={rider.status === 'Online' ? 'default' : rider.status === 'Delivering' ? 'secondary' : 'outline'}
                                        className={rider.status === 'Online' ? 'bg-green-500' : ''}
                                    >
                                        {rider.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                        <Button aria-haspopup="true" size="icon" variant="ghost">
                                            <MoreHorizontal className="h-4 w-4" />
                                            <span className="sr-only">Toggle menu</span>
                                        </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                        <DropdownMenuItem>View Details</DropdownMenuItem>
                                        <DropdownMenuItem>Suspend Account</DropdownMenuItem>
                                        <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}
