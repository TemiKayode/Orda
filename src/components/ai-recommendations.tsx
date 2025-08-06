'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Button } from '@/components/ui/button';
import { Wand2, ThumbsUp, ThumbsDown, Info } from 'lucide-react';
import { Skeleton } from './ui/skeleton';
import { RecommendationInput, RecommendationOutput, recommendProducts } from '@/ai/flows/recommendations';
import { getMenuItems } from '@/services/menuService';
import Image from 'next/image';

const allMenuItems = getMenuItems();

const RecommendationSkeleton = () => (
    <div className="space-y-2">
        <Skeleton className="h-32 w-full rounded-lg" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
    </div>
)

export function AiRecommendations({ orderHistory }: { orderHistory: RecommendationInput['orderHistory'] }) {
  const [recommendation, setRecommendation] = useState<RecommendationOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    async function getRecommendations() {
      if (!orderHistory || orderHistory.length === 0) {
        setLoading(false);
        return;
      };

      setLoading(true);
      setError(null);
      try {
        const result = await recommendProducts({
          orderHistory,
          context: {
            timeOfDay: new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'
          }
        });
        
        // Filter out recommendations for items that don't exist in our menu
        const validRecommendations = result.recommendations.filter(rec => 
          allMenuItems.some(item => item.name === rec.itemName)
        );

        setRecommendation({ recommendations: validRecommendations });

      } catch (e) {
        console.error(e);
        setError('Could not get AI recommendations right now.');
      } finally {
        setLoading(false);
      }
    }
    getRecommendations();
  }, [orderHistory]);

  if (error) {
    return (
        <Card className="border-destructive">
             <CardHeader>
                <CardTitle className="flex items-center gap-2 text-destructive">
                    <Wand2 /> AI Recommendations
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p>{error}</p>
            </CardContent>
        </Card>
    )
  }
  
  if (loading) {
    return (
        <div>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><Wand2 /> You Might Also Like...</h2>
            <Carousel opts={{ align: 'start' }}>
                <CarouselContent>
                    {[...Array(3)].map((_, index) => (
                        <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                            <div className="p-1">
                                <RecommendationSkeleton />
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
        </div>
    )
  }

  if (!recommendation || recommendation.recommendations.length === 0) {
    return null; // Don't show anything if there are no recommendations
  }

  return (
    <div>
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><Wand2 /> You Might Also Like...</h2>
        <Carousel
            opts={{
            align: 'start',
            }}
            className="w-full"
        >
            <CarouselContent>
            {recommendation.recommendations.map((rec, index) => {
                const menuItem = allMenuItems.find(item => item.name === rec.itemName);
                if (!menuItem) return null;
                return (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                        <div className="p-1 h-full">
                            <Card className="h-full flex flex-col">
                                <CardHeader className="p-0">
                                     <Image src={menuItem.image} alt={menuItem.name} width={600} height={400} className="w-full h-40 object-cover rounded-t-lg" data-ai-hint={menuItem['data-ai-hint']}/>
                                </CardHeader>
                                <CardContent className="p-4 flex-1">
                                    <CardTitle className="text-lg flex justify-between items-start">
                                        {rec.itemName}
                                        <TooltipProvider>
                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <Info className="h-4 w-4 text-muted-foreground cursor-pointer" />
                                                </TooltipTrigger>
                                                <TooltipContent>
                                                    <p className="max-w-xs">{rec.reason}</p>
                                                </TooltipContent>
                                            </Tooltip>
                                        </TooltipProvider>
                                    </CardTitle>
                                    <CardDescription>{menuItem.description}</CardDescription>
                                </CardContent>
                                <CardContent className="p-4 pt-0 flex justify-between items-center">
                                    <Button size="sm">Add to Cart</Button>
                                    <div className="flex gap-1">
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:bg-green-100 hover:text-green-600">
                                            <ThumbsUp className="h-4 w-4"/>
                                        </Button>
                                         <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:bg-red-100 hover:text-red-600">
                                            <ThumbsDown className="h-4 w-4"/>
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </CarouselItem>
            )})}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
        </Carousel>
    </div>
  );
}
