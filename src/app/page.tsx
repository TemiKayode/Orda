import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold text-primary">Orda</h1>
        <p className="text-xl text-muted-foreground">
          Your city, delivered.
        </p>
        <Button asChild size="lg">
          <Link href="/browse">
            Start Ordering <ArrowRight className="ml-2" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
