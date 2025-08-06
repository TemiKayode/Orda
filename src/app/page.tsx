

'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Map, List, Star, Utensils, GlassWater, Pill, Calendar, Clock, MapPin } from 'lucide-react';
import Image from 'next/image';
import { getVendors } from '@/services/vendorService';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import Link from 'next/link';

const allVendors = getVendors();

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
      <Button asChild className="w-full">
        <Link href={`/restaurant/${vendor.id}`}>View Menu</Link>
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
  const [viewMode, setViewMode] = useState('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [cuisine, setCuisine] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [deliveryTime, setDeliveryTime] = useState([120]);
  const [deliveryOption, setDeliveryOption] = useState('asap');
  const [scheduledDate, setScheduledDate] = useState<Date | undefined>();
  const [locationQuery, setLocationQuery] = useState('');

  const filteredVendors = useMemo(() => {
    return allVendors.filter(vendor => {
      const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) || vendor.cuisine.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCuisine = cuisine === 'all' || vendor.cuisine === cuisine;
      const matchesPrice = priceRange === 'all' || vendor.price === priceRange;
      const matchesDeliveryTime = vendor.deliveryTime <= deliveryTime[0];

      // Placeholder for location filtering
      const matchesLocation = locationQuery === '' || true; 

      return matchesSearch && matchesCuisine && matchesPrice && matchesDeliveryTime && matchesLocation;
    });
  }, [searchQuery, cuisine, priceRange, deliveryTime, locationQuery]);
  
  const featuredVendors = allVendors.filter(v => v.featured);
  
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
        <CardContent className="p-4 flex flex-wrap gap-4 items-center">
            <div className="relative flex-grow min-w-[200px]">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Enter your delivery address" 
                  className="pl-10"
                  value={locationQuery}
                  onChange={(e) => setLocationQuery(e.target.value)}
                />
            </div>
            <Input 
              placeholder="Search vendors or items..." 
              className="flex-grow min-w-[200px]"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Select value={cuisine} onValueChange={setCuisine}>
                <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="Cuisine" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Cuisines</SelectItem>
                    <SelectItem value="Nigerian">Nigerian</SelectItem>
                    <SelectItem value="Grill">Grill</SelectItem>
                    <SelectItem value="Groceries">Groceries</SelectItem>
                    <SelectItem value="Meds">Meds</SelectItem>
                </SelectContent>
            </Select>
            <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Prices</SelectItem>
                    <SelectItem value="$">$</SelectItem>
                    <SelectItem value="$$">$$</SelectItem>
                    <SelectItem value="$$$">$$$</SelectItem>
                </SelectContent>
            </Select>
            <div className="w-full md:w-[200px] space-y-2">
                <label className="text-sm font-medium">Max Delivery Time: {deliveryTime[0]} min</label>
                <Slider defaultValue={[120]} max={120} step={5} onValueChange={setDeliveryTime} value={deliveryTime} />
            </div>
            <div className="flex items-center gap-4">
              <RadioGroup value={deliveryOption} onValueChange={setDeliveryOption} className="flex">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="asap" id="asap" />
                    <Label htmlFor="asap" className="flex items-center gap-1"><Clock className="h-4 w-4"/>ASAP</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="schedule" id="schedule" />
                    <Label htmlFor="schedule" className="flex items-center gap-1"><Calendar className="h-4 w-4"/>Schedule</Label>
                  </div>
              </RadioGroup>
              {deliveryOption === 'schedule' && (
                  <Popover>
                      <PopoverTrigger asChild>
                          <Button variant="outline" className="w-[240px] justify-start text-left font-normal">
                              <Calendar className="mr-2 h-4 w-4" />
                              {scheduledDate ? scheduledDate.toLocaleDateString() : 'Select a date'}
                          </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                          <CalendarComponent mode="single" selected={scheduledDate} onSelect={setScheduledDate} />
                      </PopoverContent>
                  </Popover>
              )}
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
            {filteredVendors.length > 0 ? (
              filteredVendors.map((vendor) => (
                <VendorCard key={vendor.id} vendor={vendor} />
              ))
            ) : (
              <p className="text-muted-foreground col-span-full">No vendors match your current filters.</p>
            )}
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
