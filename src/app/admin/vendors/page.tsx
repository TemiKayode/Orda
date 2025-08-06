

'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, PlusCircle, Search, Utensils, GlassWater, Pill } from "lucide-react";
import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";

const VendorIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'restaurant': return <Utensils className="h-5 w-5 text-muted-foreground" />;
    case 'supermarket': return <GlassWater className="h-5 w-5 text-muted-foreground" />;
    case 'pharmacy': return <Pill className="h-5 w-5 text-muted-foreground" />;
    default: return <Utensils className="h-5 w-5 text-muted-foreground" />;
  }
}

export default function AdminVendorsPage() {
    const [allVendors, setAllVendors] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        const unsubscribe = onSnapshot(collection(db, 'vendors'), (snapshot) => {
            const vendorsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setAllVendors(vendorsData);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);


    return (
        <Card>
            <CardHeader>
                <CardTitle>Manage Vendors</CardTitle>
                <CardDescription>Onboard, view, and manage all vendors on the platform.</CardDescription>
                 <div className="flex justify-between items-center pt-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search vendors..." className="pl-10" />
                    </div>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add New Vendor
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Vendor</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Rating</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead><span className="sr-only">Actions</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={5} className="h-24 text-center">
                                    Loading vendors...
                                </TableCell>
                            </TableRow>
                        ) : allVendors.map((vendor) => (
                            <TableRow key={vendor.id}>
                                <TableCell className="font-medium">
                                    <div className="flex items-center gap-3">
                                        <Avatar>
                                            <AvatarImage src={vendor.image} data-ai-hint={vendor['data-ai-hint']} />
                                            <AvatarFallback>{vendor.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p>{vendor.name}</p>
                                            <p className="text-xs text-muted-foreground">{vendor.cuisine}</p>
                                        </div>
                                    </div>
                                </TableCell>
                                 <TableCell>
                                    <div className="flex items-center gap-2">
                                        <VendorIcon type={vendor.type} />
                                        <span className="capitalize">{vendor.type}</span>
                                    </div>
                                 </TableCell>
                                <TableCell>{vendor.rating.toFixed(1)}</TableCell>
                                <TableCell>
                                    <Badge variant="default" className="bg-green-500">
                                        Active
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
                                         <DropdownMenuItem>Pause Service</DropdownMenuItem>
                                        <DropdownMenuItem className="text-destructive">Remove Vendor</DropdownMenuItem>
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
