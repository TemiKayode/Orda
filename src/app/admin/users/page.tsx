

'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, PlusCircle, Search } from "lucide-react";


const mockUsers = [
    {
        id: 'USR001',
        name: 'Bade Thompson',
        email: 'bade@example.com',
        totalOrders: 25,
        status: 'Active',
        joined: '2023-01-15',
        avatar: 'https://source.unsplash.com/100x100/?user-avatar',
        'data-ai-hint': 'user avatar'
    },
    {
        id: 'USR002',
        name: 'Chioma Okoro',
        email: 'chioma@example.com',
        totalOrders: 10,
        status: 'Active',
        joined: '2023-02-20',
        avatar: 'https://source.unsplash.com/100x100/?woman-portrait',
        'data-ai-hint': 'woman portrait'
    },
    {
        id: 'USR003',
        name: 'Adamu Bello',
        email: 'adamu@example.com',
        totalOrders: 5,
        status: 'Suspended',
        joined: '2023-03-10',
        avatar: 'https://source.unsplash.com/100x100/?man-portrait',
        'data-ai-hint': 'man portrait'
    }
]

export default function AdminUsersPage() {

    return (
        <Card>
            <CardHeader>
                <CardTitle>Manage Users</CardTitle>
                <CardDescription>View, edit, and manage all registered users.</CardDescription>
                 <div className="flex justify-between items-center pt-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search users..." className="pl-10" />
                    </div>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add New User
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>User</TableHead>
                            <TableHead>Total Orders</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Date Joined</TableHead>
                            <TableHead><span className="sr-only">Actions</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {mockUsers.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell className="font-medium">
                                    <div className="flex items-center gap-3">
                                        <Avatar>
                                            <AvatarImage src={user.avatar} data-ai-hint={user['data-ai-hint']} />
                                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p>{user.name}</p>
                                            <p className="text-xs text-muted-foreground">{user.email}</p>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>{user.totalOrders}</TableCell>
                                <TableCell>
                                     <Badge variant={user.status === 'Active' ? 'default' : 'destructive'}
                                        className={user.status === 'Active' ? 'bg-green-500' : ''}
                                    >
                                        {user.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>{user.joined}</TableCell>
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
