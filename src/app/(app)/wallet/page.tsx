
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Wallet } from 'lucide-react';

export default function WalletPage() {
  return (
    <div className="max-w-4xl mx-auto">
       <div className="flex items-center gap-4 mb-8">
        <Wallet className="h-8 w-8" />
        <h1 className="text-3xl font-bold">Wallet</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Wallet</CardTitle>
          <CardDescription>Manage your funds and transactions.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Wallet page is under construction.</p>
        </CardContent>
      </Card>
    </div>
  );
}
