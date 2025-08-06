import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground">
      <main className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
        <h1 className="text-6xl font-bold text-primary">Orda</h1>
        <p className="text-2xl text-muted-foreground max-w-2xl">
          Your city, delivered. Fresh groceries, delicious meals, and pharmacy essentials right to your doorstep.
        </p>
        <div className="flex gap-4">
          <Button asChild size="lg">
            <Link href="/browse">
              Start Ordering <ArrowRight className="ml-2" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/login">
              Become a Partner
            </Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
