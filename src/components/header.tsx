import Link from "next/link";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Search, ShoppingCart, User } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/browse" className="mr-6 flex items-center space-x-2">
          <span className="font-bold text-primary text-lg">Orda</span>
        </Link>
        <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search for anything..." className="pl-10" />
        </div>
        <nav className="flex items-center space-x-2 ml-6">
            <Button variant="ghost" size="icon">
                <ShoppingCart />
            </Button>
            <Button variant="ghost" size="icon">
                <User />
            </Button>
        </nav>
      </div>
    </header>
  );
}
