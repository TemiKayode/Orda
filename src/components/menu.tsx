
'use client';

import { useMemo } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle } from 'lucide-react';

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);
};

interface MenuItem {
    id: number;
    name: string;
    description: string;
    price: number;
    category: string;
    image: string;
    'data-ai-hint': string;
}

interface MenuProps {
  menuItems: MenuItem[];
  onAddToCart: (item: MenuItem) => void;
}

export default function Menu({ menuItems, onAddToCart }: MenuProps) {
  const groupedMenu = useMemo(() => {
    return menuItems.reduce((acc, item) => {
      const { category } = item;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(item);
      return acc;
    }, {} as Record<string, MenuItem[]>);
  }, [menuItems]);

  return (
    <div className="space-y-8">
      {Object.entries(groupedMenu).map(([category, items]) => (
        <div key={category}>
          <h2 className="text-3xl font-bold mb-4">{category}</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {items.map((item) => (
              <Card key={item.id} className="flex flex-col">
                <CardHeader>
                   <CardTitle>{item.name}</CardTitle>
                   <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex justify-between items-end">
                  <p className="font-bold text-lg">{formatPrice(item.price)}</p>
                  <Button variant="outline" size="sm" onClick={() => onAddToCart(item)}>
                     <PlusCircle className="mr-2 h-4 w-4" /> Add
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
