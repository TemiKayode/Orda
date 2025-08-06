'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Map, List, Star, Utensils, GlassWater, Pill } from 'lucide-react';
import Image from 'next/image';

const vendors = [
  { id: 1, name: 'Mama\'s Kitchen', type: 'restaurant', cuisine: 'Nigerian', price: '$$', deliveryTime: 30, rating: 4.5, image: 'https://placehold.co/600x400.png', featured: true, 'data-ai-hint': 'nigerian food' },
  { id: 2, name: 'ShopEasy Supermarket', type: 'supermarket', cuisine: 'Groceries', price: '$$', deliveryTime: 45, rating: 4.2, image: 'https://placehold.co/600x400.png', 'data-ai-hint': 'supermarket aisle' },
  { id: 3, name: 'HealthFirst Pharmacy', type: 'pharmacy', cuisine: 'Meds', price: '$$$', deliveryTime: 20, rating: 4.8, image: 'https://placehold.co/600x400.png', 'data-ai-hint': 'pharmacy counter' },
  { id: 4, name: 'The Chop House', type: 'restaurant', cuisine: 'Grill', price: '$$$', deliveryTime: 50, rating: 4.6, image: 'https://placehold.co/600x400.png', featured: true, 'data-ai-hint': 'grilled meat' },
  { id: 5, name: 'Daily Needs Grocers', type: 'supermarket', cuisine: 'Groceries', price: '$', deliveryTime: 35, rating: 4.0, image: 'https://placehold.co/600x400.png', 'data-ai-hint': 'fresh produce' },
  { id: 6, name: 'Wellness Pharmacy', type: 'pharmacy', cuisine: 'Meds', price: '$$', deliveryTime: 25, rating: 4.7, image: 'https://placehold.co/600x400.png', 'data-ai-hint': 'vitamins supplements' },
];

const VendorIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'restaurant': return <Utensils className="h-5 w-5 text-accent" />;
    case 'supermarket': return <GlassWater className="h-5 w-5 text-accent" />;
    case 'pharmacy': return <Pill className="h-5 w-5 text-accent" />;
    default: return <Utensils className="h-5 w-5 text-accent" />;
  }
}

const VendorCard = ({ vendor }: { vendor: any }) => (
  <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
    <CardHeader className="p-0">
      <Image src={vendor.image} alt={vendor.name} width={600} height={400} className="w-full h-40 object-cover" data-ai-hint={vendor['data-ai-hint']} />
    </CardHeader>
    <CardContent className="p-4">
      <div className="flex justify-between items-start">
        <CardTitle className="text-lg font-bold">{vendor.name}</CardTitle>
        <VendorIcon type={vendor.type} />
      </div>
      <p className="text-sm text-muted-foreground">{vendor.cuisine}</p>
      <div className="flex items-center mt-2">
        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
        <span className="text-sm text-muted-foreground ml-1">{vendor.rating}</span>
        <span className="text-sm text-muted-foreground mx-2">•</span>
        <span className="text-sm text-muted-foreground">{vendor.deliveryTime} min</span>
        <span className="text-sm text-muted-foreground mx-2">•</span>
        <span className="text-sm font-semibold">{vendor.price}</span>
      </div>
    </CardContent>
    <CardFooter className="p-4 pt-0">
      <Button className="w-full">View Menu</Button>
    </CardFooter>
  </Card>
);

const FeaturedVendorCard = ({ vendor }: { vendor: any }) => (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 border-2 border-primary">
        <CardHeader className="p-0 relative">
            <Image src={vendor.image} alt={vendor.name} width={800} height={400} className="w-full h-48 object-cover" data-ai-hint={vendor['data-ai-hint']}/>
            <div className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded-full">FEATURED</div>
        </CardHeader>
        <CardContent className="p-4">
            <div className="flex justify-between items-start">
                <CardTitle className="text-xl font-bold">{vendor.name}</CardTitle>
                <VendorIcon type={vendor.type} />
            </div>
            <p className="text-md text-muted-foreground">{vendor.cuisine}</p>
            <div className="flex items-center mt-2">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <span className="text-md text-muted-foreground ml-1">{vendor.rating}</span>
                <span className="text-md text-muted-foreground mx-2">•</span>
                <span className="text-md text-muted-foreground">{vendor.deliveryTime} min</span>
                <span className="text-md text-muted-foreground mx-2">•</span>
                <span className="text-md font-semibold">{vendor.price}</span>
            </div>
        </CardContent>
    </Card>
)

export default function BrowsePage() {
  const [viewMode, setViewMode] = useState('list');
  const [deliveryTime, setDeliveryTime] = useState([60]);

  const featuredVendors = vendors.filter(v => v.featured);
  
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Explore Vendors in Osogbo</h1>
        <div className="flex items-center gap-2">
          <Button variant={viewMode === 'list' ? 'default' : 'outline'} onClick={() => setViewMode('list')}>
            <List className="mr-2 h-4 w-4" /> List View
          </Button>
          <Button variant={viewMode === 'map' ? 'default' : 'outline'} onClick={() => setViewMode('map')}>
            <Map className="mr-2 h-4 w-4" /> Map View
          </Button>
        </div>
      </div>
      
      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row gap-4 items-center">
            <Input placeholder="Search vendors..." className="flex-grow" />
            <Select>
                <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="Cuisine" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="nigerian">Nigerian</SelectItem>
                    <SelectItem value="grill">Grill</SelectItem>
                    <SelectItem value="groceries">Groceries</SelectItem>
                    <SelectItem value="meds">Meds</SelectItem>
                </SelectContent>
            </Select>
            <Select>
                <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="1">$</SelectItem>
                    <SelectItem value="2">$$</SelectItem>
                    <SelectItem value="3">$$$</SelectItem>
                </SelectContent>
            </Select>
            <div className="w-full md:w-[200px] space-y-2">
                <label className="text-sm font-medium">Delivery Time: {deliveryTime[0]} min</label>
                <Slider defaultValue={[60]} max={120} step={5} onValueChange={setDeliveryTime} />
            </div>
        </CardContent>
      </Card>
      
      <div>
        <h2 className="text-2xl font-bold mb-4">Featured Vendors</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredVendors.map(vendor => <FeaturedVendorCard key={vendor.id} vendor={vendor} />)}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">All Vendors</h2>
        {viewMode === 'list' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vendors.map((vendor) => (
              <VendorCard key={vendor.id} vendor={vendor} />
            ))}
          </div>
        ) : (
          <Card className="h-[500px] flex items-center justify-center">
            <CardContent className="text-center">
              <Map className="h-16 w-16 mx-auto text-muted-foreground" />
              <p className="mt-4 text-muted-foreground">Map view coming soon!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
