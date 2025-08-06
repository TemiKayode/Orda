
'use client';

import { useState, useMemo, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Map, List, Star, Utensils, GlassWater, Pill, Package, MapPin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Skeleton } from '@/components/ui/skeleton';

const VendorIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'restaurant': return <Utensils className="h-5 w-5 text-accent" />;
    case 'supermarket': return <GlassWater className="h-5 w-5 text-accent" />;
    case 'pharmacy': return <Pill className="h-5 w-5 text-accent" />;
    case 'courier': return <Package className="h-5 w-5 text-accent" />;
    default: return <Utensils className="h-5 w-5 text-accent" />;
  }
}

const VendorCardSkeleton = () => (
    <Card>
        <Skeleton className="h-40 w-full" />
        <CardContent className="p-4 space-y-2">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-full" />
        </CardContent>
        <CardFooter>
            <Skeleton className="h-10 w-full" />
        </CardFooter>
    </Card>
)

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
       <Button asChild className="w-full">
         {vendor.type === 'courier' ? <Link href="/send-package">Send a Package</Link> : <Link href={`/restaurant/${vendor.id}`}>View Menu</Link>}
      </Button>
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
        <CardFooter className="p-4 pt-0">
          <Button asChild className="w-full">
            <Link href={`/restaurant/${vendor.id}`}>View Menu</Link>
          </Button>
      </CardFooter>
    </Card>
)

export default function HomePage() {
  const [allVendors, setAllVendors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [deliveryTime, setDeliveryTime] = useState([120]);
  const [locationQuery, setLocationQuery] = useState('');

  useEffect(() => {
    setLoading(true);
    const unsubscribe = onSnapshot(collection(db, 'vendors'), (snapshot) => {
        const vendorsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setAllVendors(vendorsData);
        setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredVendors = useMemo(() => {
    return allVendors.filter(vendor => {
      const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) || vendor.cuisine.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || vendor.type === selectedCategory;
      const matchesPrice = priceRange === 'all' || vendor.price === priceRange;
      const matchesDeliveryTime = vendor.deliveryTime <= deliveryTime[0];
      const matchesLocation = locationQuery === '' || true; 

      return matchesSearch && matchesCategory && matchesPrice && matchesDeliveryTime && matchesLocation;
    });
  }, [allVendors, searchQuery, selectedCategory, priceRange, deliveryTime, locationQuery]);
  
  const featuredVendors = useMemo(() => {
    return allVendors.filter(v => v.featured && (selectedCategory === 'all' || v.type === selectedCategory));
  }, [allVendors, selectedCategory]);
  
  const categories = [
    { name: 'All', value: 'all', icon: <Utensils className="h-6 w-6" /> },
    { name: 'Restaurants', value: 'restaurant', icon: <Utensils className="h-6 w-6" /> },
    { name: 'Supermarkets', value: 'supermarket', icon: <GlassWater className="h-6 w-6" /> },
    { name: 'Pharmacies', value: 'pharmacy', icon: <Pill className="h-6 w-6" /> },
    { name: 'Send Package', value: 'courier', icon: <Package className="h-6 w-6" /> },
  ]

  return (
    <div className="space-y-8">
      <div className="text-center p-8 bg-primary/10 rounded-lg">
        <h1 className="text-4xl font-bold">Anything you need, delivered.</h1>
        <p className="text-muted-foreground mt-2">Your favorite stores in Osogbo, right at your fingertips.</p>
         <div className="relative max-w-xl mx-auto mt-6">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder="Enter your delivery address" 
              className="pl-12 h-12 rounded-full shadow-md"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
            />
        </div>
      </div>
     
      <Card>
        <CardContent className="p-4 flex flex-wrap gap-4 items-center justify-center">
            {categories.map(category => (
                <Button 
                  key={category.value}
                  variant={selectedCategory === category.value ? 'default' : 'outline'}
                  className="flex-col h-24 w-24 sm:h-28 sm:w-28"
                  onClick={() => setSelectedCategory(category.value)}
                >
                    {category.icon}
                    <span className="mt-2 text-sm font-medium">{category.name}</span>
                </Button>
            ))}
        </CardContent>
      </Card>
      
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">
          {selectedCategory === 'all' ? 'Featured Vendors' : `Featured in ${categories.find(c => c.value === selectedCategory)?.name}`}
        </h2>
        <div className="flex items-center gap-2">
          <Input 
            placeholder="Search vendors..." 
            className="hidden md:block"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Button variant={viewMode === 'list' ? 'secondary' : 'ghost'} size="icon" onClick={() => setViewMode('list')}>
            <List className="h-5 w-5" />
          </Button>
          <Button variant={viewMode === 'map' ? 'secondary' : 'ghost'} size="icon" onClick={() => setViewMode('map')}>
            <Map className="h-5 w-5" />
          </Button>
        </div>
      </div>
    
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <VendorCardSkeleton />
            <VendorCardSkeleton />
        </div>
      ) : featuredVendors.length > 0 && selectedCategory !== 'courier' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredVendors.map(vendor => <FeaturedVendorCard key={vendor.id} vendor={vendor} />)}
        </div>
      ) : null}


      <div>
        <h2 className="text-2xl font-bold mb-4">
          {selectedCategory === 'all' ? 'All Vendors' : `All ${categories.find(c => c.value === selectedCategory)?.name}`}
        </h2>
        {viewMode === 'list' ? (
          loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => <VendorCardSkeleton key={i} />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVendors.length > 0 ? (
                filteredVendors.map((vendor) => (
                  <VendorCard key={vendor.id} vendor={vendor} />
                ))
              ) : (
                <p className="text-muted-foreground col-span-full text-center py-10">No vendors match your current filters.</p>
              )}
            </div>
          )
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
