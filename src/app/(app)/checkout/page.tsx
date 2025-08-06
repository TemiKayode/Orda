
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard, ShieldCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';

const PaystackIcon = () => (
    <svg width="24" height="24" viewBox="0 0 102 102" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="51" cy="51" r="51" fill="#fff"/>
        <path d="M50.6274 74.321C63.6666 74.321 74.2262 63.7614 74.2262 50.7222C74.2262 37.683 63.6666 27.1234 50.6274 27.1234C37.5882 27.1234 27.0286 37.683 27.0286 50.7222C27.0286 63.7614 37.5882 74.321 50.6274 74.321Z" fill="#011B33"/>
        <path d="M50.6274 44.205C54.2647 44.205 57.2131 41.2566 57.2131 37.6193C57.2131 33.982 54.2647 31.0336 50.6274 31.0336C46.9901 31.0336 44.0417 33.982 44.0417 37.6193C44.0417 41.2566 46.9901 44.205 50.6274 44.205Z" fill="url(#paint0_linear_103_2)"/>
        <defs>
        <linearGradient id="paint0_linear_103_2" x1="50.6274" y1="31.0336" x2="50.6274" y2="44.205" gradientUnits="userSpaceOnUse">
        <stop stopColor="#00C3F7"/>
        <stop offset="1" stopColor="#0281A4"/>
        </linearGradient>
        </defs>
    </svg>
);


export default function CheckoutPage() {
    const router = useRouter();

    const handlePayment = () => {
        // In a real app, this would redirect to Paystack's checkout page
        // For now, we'll simulate a successful payment and redirect to the order tracking page.
        console.log("Redirecting to Paystack...");
        // Simulate a delay for the payment process
        setTimeout(() => {
            router.push('/track-order');
        }, 2000);
    }
  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Confirm Your Payment</CardTitle>
          <CardDescription>You are about to pay for your order. Please review the details below.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="p-4 bg-muted/50 rounded-lg text-center">
                <p className="text-sm text-muted-foreground">Total Amount</p>
                <p className="text-4xl font-bold text-primary">₦5,500.00</p>
            </div>
          
            <div className="text-center">
                <Button onClick={handlePayment} className="w-full h-14 text-lg font-bold">
                    <PaystackIcon />
                    Pay with Paystack
                </Button>
            </div>

            <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Secure Payment</span>
                </div>
                 <div className="flex items-center gap-1">
                    <CreditCard className="h-4 w-4" />
                    <span>Card, Bank, USSD</span>
                </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
