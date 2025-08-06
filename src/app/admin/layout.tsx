
'use client';

import {
  Bell,
  Home,
  LineChart,
  Package,
  Package2,
  ShoppingCart,
  Users,
  LogOut,
  Users2,
  Bike,
  Building,
  ShieldAlert,
} from 'lucide-react';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Toaster } from '@/components/ui/toaster';
import { usePathname } from 'next/navigation';

function AdminSidebar() {
    const pathname = usePathname();

    const menuItems = [
        { href: '/admin/dashboard', label: 'Dashboard', icon: Home },
        { href: '/admin/analytics', label: 'Analytics', icon: LineChart },
        { href: '/admin/users', label: 'Users', icon: Users2 },
        { href: '/admin/vendors', label: 'Vendors', icon: Building },
        { href: '/admin/riders', label: 'Riders', icon: Bike },
        { href: '/admin/reliability', label: 'Site Reliability', icon: ShieldAlert },
    ]
    return (
    <Sidebar>
        <SidebarContent>
            <SidebarHeader>
                 <div className="flex items-center gap-2">
                    <Package2 className="h-6 w-6" />
                    <h2 className="text-lg font-semibold">Orda Admin</h2>
                </div>
            </SidebarHeader>
             <SidebarMenu>
                {menuItems.map(item => (
                     <SidebarMenuItem key={item.href}>
                         <SidebarMenuButton asChild isActive={pathname.startsWith(item.href)}>
                             <Link href={item.href}>
                                <item.icon className="h-4 w-4" />
                                <span>{item.label}</span>
                             </Link>
                         </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
             </SidebarMenu>
        </SidebarContent>
         <SidebarFooter>
            <SidebarMenu>
                 <SidebarMenuItem>
                    <SidebarMenuButton>
                        <LogOut className="h-4 w-4" />
                        <span>Logout</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarFooter>
    </Sidebar>
    )
}


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
     <SidebarProvider>
      <div className="flex min-h-screen w-full flex-col bg-muted/40">
        <AdminSidebar />
        <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
          <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
            <SidebarTrigger className="sm:hidden" />
          </header>
          <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
            {children}
          </main>
        </div>
         <Toaster />
      </div>
    </SidebarProvider>
  );
}
