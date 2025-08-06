

'use client';

import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import { Star, Clock, ShoppingCart, Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import Menu from '@/components/menu';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { collection, query, where, onSnapshot, getDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Skeleton } from '@/components/ui/skeleton';

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);
};

// Define types for better state management
type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

export default function RestaurantPage({ params }: { params: { id: string } }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [vendor, setVendor] = useState<any>(null);
  const [menuItems, setMenuItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { id } = params;

  useEffect(() => {
    if (!id) return;
    setLoading(true);

    // Fetch Vendor Details
    const vendorDocRef = doc(db, 'vendors', id);
    const unsubscribeVendor = onSnapshot(vendorDocRef, (doc) => {
      if (doc.exists()) {
        setVendor({ id: doc.id, ...doc.data() });
      } else {
        notFound();
      }
    });

    // Fetch Menu Items
    const menuItemsQuery = query(collection(db, 'menuItems'), where('vendorId', '==', id));
    const unsubscribeMenu = onSnapshot(menuItemsQuery, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMenuItems(items);
      setLoading(false);
    });

    return () => {
      unsubscribeVendor();
      unsubscribeMenu();
    };

  }, [id]);


  if (loading) {
    return (
        <div className="space-y-8">
             <Card className="overflow-hidden">
                <Skeleton className="h-48 w-full" />
                <CardContent className="p-6 space-y-4">
                    <Skeleton className="h-10 w-3/4" />
                    <Skeleton className="h-6 w-1/2" />
                    <Skeleton className="h-5 w-full" />
                </CardContent>
            </Card>
             <div className="grid md:grid-cols-12 gap-8">
                <div className="md:col-span-8 lg:col-span-9 space-y-4">
                    <Skeleton className="h-12 w-1/4" />
                    <div className="grid sm:grid-cols-2 gap-6">
                        <Skeleton className="h-40 w-full" />
                        <Skeleton className="h-40 w-full" />
                         <Skeleton className="h-40 w-full" />
                        <Skeleton className="h-40 w-full" />
                    </div>
                </div>
             </div>
        </div>
    )
  }

  if (!vendor) {
    notFound();
  }

  const addToCart = (item: any) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        return currentCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...currentCart, { id: item.id, name: item.name, price: item.price, quantity: 1 }];
    });
  };

  const updateQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity < 1) {
      setCart((currentCart) => currentCart.filter((item) => item.id !== itemId));
    } else {
      setCart((currentCart) =>
        currentCart.map((item) =>
          item.id === itemId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };
  
  const cartSubtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="space-y-8">
      {/* Restaurant Header */}
      <Card className="overflow-hidden">
        <CardHeader className="p-0">
          <Image
            src={vendor.image}
            alt={vendor.name}
            width={1200}
            height={300}
            className="w-full h-48 object-cover"
            data-ai-hint={vendor['data-ai-hint']}
          />
        </CardHeader>
        <CardContent className="p-6">
          <CardTitle className="text-4xl font-bold">{vendor.name}</CardTitle>
          <CardDescription className="text-lg mt-1">{vendor.cuisine}</CardDescription>
          <div className="flex items-center text-muted-foreground mt-4 gap-6">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <span className="font-semibold">{vendor.rating}</span>
              <span>(500+ ratings)</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>{vendor.deliveryTime} min</span>
            </div>
             <div className="flex items-center gap-2">
                <span>{vendor.price}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="grid md:grid-cols-12 gap-8">
        
        {/* Menu Section */}
        <div className="md:col-span-8 lg:col-span-9">
          <Menu menuItems={menuItems} onAddToCart={addToCart} />
        </div>

        {/* Cart/Order Summary Section */}
        <div className="md:col-span-4 lg:col-span-3">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="h-6 w-6" />
                Your Order
              </CardTitle>
            </CardHeader>
            <CardContent>
              {cart.length === 0 ? (
                <p className="text-muted-foreground text-center">Your cart is empty. Add items from the menu to get started.</p>
              ) : (
                <div className="space-y-4">
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-sm text-muted-foreground">{formatPrice(item.price)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="font-semibold text-sm">{item.quantity}</span>
                        <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  <Separator />
                  <div className="flex justify-between font-semibold">
                    <span>Subtotal</span>
                    <span>{formatPrice(cartSubtotal)}</span>
                  </div>
                </div>
              )}
            </CardContent>
            {cart.length > 0 && (
                <CardFooter>
                    <Button asChild className="w-full">
                        <Link href="/cart">Go to Cart</Link>
                    </Button>
                </CardFooter>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
