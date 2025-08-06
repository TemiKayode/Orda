
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Trash2, ShoppingCart, Info, Minus, Plus, MailWarning } from 'lucide-react';
import Image from 'next/image';
import { getVendors } from '@/services/vendorService';
import { AiRecommendations } from '@/components/ai-recommendations';
import Link from 'next/link';
import { getMenuItems } from '@/services/menuService';
import { supabase } from '@/lib/supabase';
import type { User } from '@supabase/supabase-js';
import { VerificationModal } from '@/components/verification-modal';
import { useToast } from '@/hooks/use-toast';

// Mock cart data. In a real app, this would come from a state management solution (e.g., Context, Redux, Zustand).
const initialCartItems = [
  { id: 1, name: 'Jollof Rice', price: 1500, quantity: 2, image: 'https://placehold.co/150x150.png', 'data-ai-hint': 'jollof rice', vendorId: '1' },
  { id: 2, name: 'Suya', price: 2500, quantity: 1, image: 'https://placehold.co/150x150.png', 'data-ai-hint': 'suya skewers', vendorId: '1' },
  { id: 3, name: 'Painkillers (500mg)', price: 500, quantity: 1, image: 'https://placehold.co/150x150.png', 'data-ai-hint': 'medicine pills', vendorId: '3' },
  { id: 4, name: 'Fresh Tomatoes (1kg)', price: 800, quantity: 1, image: 'https://placehold.co/150x150.png', 'data-ai-hint': 'fresh tomatoes', vendorId: '2' },
];

const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [allVendors, setAllVendors] = useState<any[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [isVerificationModalOpen, setVerificationModalOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const fetchVendors = async () => {
      const vendors = await getVendors();
      setAllVendors(vendors);
    }
    fetchVendors();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

     const checkSession = async () => {
        const { data } = await supabase.auth.getSession();
        setUser(data.session?.user ?? null);
    }
    checkSession();

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const isVerified = user?.email_confirmed_at != null;

  const handleCheckoutClick = (e: React.MouseEvent) => {
    if (user && !isVerified) {
      e.preventDefault();
      setVerificationModalOpen(true);
    }
  };

  const handleSendVerification = async () => {
    if (user) {
      try {
        const { error } = await supabase.auth.resend({
          type: 'signup',
          email: user.email!,
        })
        if (error) throw error;
        toast({
          title: "Verification Email Sent",
          description: "A verification link has been sent to your email address. Please check your inbox.",
        });
      } catch (error) {
        console.error("Error sending verification email:", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Could not send verification email. Please try again later.",
        });
      }
    }
  };


  const updateQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity < 1) {
        // Remove item if quantity is less than 1
        setCartItems(cartItems.filter(item => item.id !== itemId));
    } else {
        setCartItems(cartItems.map(item => item.id === itemId ? { ...item, quantity: newQuantity } : item));
    }
  };

  const removeItem = (itemId: number) => {
    setCartItems(cartItems.filter(item => item.id !== itemId));
  };
  
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const uniqueVendorIds = [...new Set(cartItems.map(item => item.vendorId))];
  const multiVendorDiscount = uniqueVendorIds.length > 1 ? subtotal * 0.10 : 0;
  const deliveryFee = 500; // Placeholder
  const total = subtotal - multiVendorDiscount + deliveryFee;

  const itemsByVendor = cartItems.reduce((acc, item) => {
    const vendor = allVendors.find(v => v.id.toString() === item.vendorId.toString());
    const vendorName = vendor ? vendor.name : 'Unknown Vendor';
    if (!acc[vendorName]) {
      acc[vendorName] = [];
    }
    acc[vendorName].push(item);
    return acc;
  }, {} as Record<string, typeof cartItems>);

  if (cartItems.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <ShoppingCart className="h-24 w-24 text-muted-foreground" />
            <h2 className="mt-6 text-2xl font-semibold">Your Cart is Empty</h2>
            <p className="mt-2 text-muted-foreground">Looks like you haven't added anything to your cart yet.</p>
            <Button asChild className="mt-6">
                <Link href="/">Start Shopping</Link>
            </Button>
        </div>
    )
  }

  return (
    <>
    <VerificationModal
        isOpen={isVerificationModalOpen}
        onClose={() => setVerificationModalOpen(false)}
        onSendVerification={handleSendVerification}
        email={user?.email || ''}
      />
    <div className="space-y-8">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
          <div className="space-y-6">
              {Object.entries(itemsByVendor).map(([vendorName, items]) => (
                  <Card key={vendorName}>
                      <CardHeader>
                          <CardTitle>{vendorName}</CardTitle>
                      </CardHeader>
                      <CardContent className="divide-y">
                          {items.map(item => (
                              <div key={item.id} className="flex items-center justify-between py-4">
                                  <div className="flex items-center gap-4">
                                      <Image src={item.image} alt={item.name} width={80} height={80} className="rounded-md object-cover" data-ai-hint={item['data-ai-hint']} />
                                      <div>
                                          <p className="font-semibold">{item.name}</p>
                                          <p className="text-sm text-muted-foreground">{formatPrice(item.price)}</p>
                                      </div>
                                  </div>
                                  <div className="flex items-center gap-4">
                                      <div className="flex items-center gap-2 border rounded-md p-1">
                                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                                          <Minus className="h-4 w-4" />
                                        </Button>
                                        <span className="font-semibold w-4 text-center">{item.quantity}</span>
                                         <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                          <Plus className="h-4 w-4" />
                                        </Button>
                                      </div>
                                      <p className="font-semibold w-20 text-right">{formatPrice(item.price * item.quantity)}</p>
                                      <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)}>
                                          <Trash2 className="h-5 w-5 text-destructive" />
                                      </Button>
                                  </div>
                              </div>
                          ))}
                      </CardContent>
                  </Card>
              ))}
          </div>
        </div>
        <div className="md:col-span-1">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between items-center text-green-600">
                  <div className="flex items-center gap-1">
                      <span>Multi-Vendor Discount (10%)</span>
                      <Info className="h-4 w-4 cursor-pointer" title="Applied for ordering from multiple vendors."/>
                  </div>
                <span>-{formatPrice(multiVendorDiscount)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span>{formatPrice(deliveryFee)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="space-y-2 pt-4">
                  <Label htmlFor="promo">Promo Code</Label>
                  <div className="flex gap-2">
                      <Input id="promo" placeholder="Enter code" />
                      <Button variant="outline">Apply</Button>
                  </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full h-12 text-lg font-bold transition-transform transform hover:scale-105 active:scale-95" disabled={user && !isVerified}>
                <Link href="/checkout" onClick={handleCheckoutClick}>
                  {user && !isVerified && <MailWarning className="mr-2 h-5 w-5" />}
                  {user && !isVerified ? 'Verify to Checkout' : 'Checkout Now'}
                  </Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>

       <Separator />

      <AiRecommendations orderHistory={cartItems.map(item => ({name: item.name, quantity: item.quantity}))} />
    </div>
    </>
  );
}
