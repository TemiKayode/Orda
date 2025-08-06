
'use client'

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal } from "lucide-react";


const mockOrders = [
    { id: '#ORD123', customer: 'Bade Thompson', status: 'Preparing', total: 3500, items: 2, time: '12:30 PM' },
    { id: '#ORD124', customer: 'Chioma Okoro', status: 'New', total: 2000, items: 1, time: '12:28 PM' },
    { id: '#ORD125', customer: 'Adamu Bello', status: 'New', total: 5500, items: 3, time: '12:25 PM' },
    { id: '#ORD126', customer: 'Femi Adebayo', status: 'Ready for Pickup', total: 1500, items: 1, time: '12:15 PM' },
    { id: '#ORD127', customer: 'Sade Williams', status: 'Picked Up', total: 4200, items: 2, time: '12:10 PM' },
    { id: '#ORD128', customer: 'Ngozi Eze', status: 'Picked Up', total: 1800, items: 1, time: '12:05 PM' },
]

export default function RestaurantOrdersPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Manage Orders</CardTitle>
                <CardDescription>View and manage all incoming and historical orders.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Order ID</TableHead>
                            <TableHead>Customer</TableHead>
                            <TableHead>Time</TableHead>
                            <TableHead>Items</TableHead>
                            <TableHead>Total</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead><span className="sr-only">Actions</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {mockOrders.map(order => (
                            <TableRow key={order.id}>
                                <TableCell className="font-medium">{order.id}</TableCell>
                                <TableCell>{order.customer}</TableCell>
                                <TableCell>{order.time}</TableCell>
                                <TableCell>{order.items}</TableCell>
                                <TableCell>₦{order.total.toLocaleString()}</TableCell>
                                <TableCell>
                                    <Badge variant={
                                        order.status === 'New' ? 'default' :
                                        order.status === 'Preparing' ? 'secondary' :
                                        'outline'
                                    } className={
                                        order.status === 'New' ? 'bg-red-500' :
                                        order.status === 'Ready for Pickup' ? 'bg-green-500' : 
                                        order.status === 'Picked Up' ? 'bg-blue-500' : ''
                                    }>
                                        {order.status}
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
                                            <DropdownMenuItem>Update Status</DropdownMenuItem>
                                            <DropdownMenuItem>Print Receipt</DropdownMenuItem>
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
