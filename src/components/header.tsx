
'use client';

import Link from 'next/link';
import {
  User,
  LogOut,
  LogIn,
  ShoppingCart,
  Search,
  Languages,
  UserPlus,
  MessageSquare,
  History,
  Settings,
  Wallet,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useState, useEffect } from 'react';
import { useLanguage } from '@/hooks/use-language';
import { supabase } from '@/lib/supabase';
import type { User as SupabaseUser } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';

export function Header() {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const { t, setLanguage } = useLanguage();
  const router = useRouter();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
      // On successful login, redirect to home if we are on a public page
      if (session?.user && (window.location.pathname === '/login' || window.location.pathname === '/signup')) {
          router.push('/home');
      }
    });
    
    // Check initial session
    const checkSession = async () => {
        const { data: { session } } = await supabase.auth.getSession();
        setUser(session?.user ?? null);
        setLoading(false);
    }
    checkSession();

    return () => {
      subscription?.unsubscribe();
    };
  }, [router]);
  
  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/home" className="mr-6 flex items-center space-x-2">
          <span className="font-bold text-primary text-lg">Orda</span>
        </Link>
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder={t('search_placeholder')} className="pl-10" />
        </div>
        <nav className="flex items-center space-x-2 ml-6">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/chat"><MessageSquare /></Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/cart"><ShoppingCart /></Link>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Languages />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>{t('language')}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => setLanguage('en')}>English</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setLanguage('yo')}>Yoruba</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {!loading &&
            (user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <User />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>{t('my_account')}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>{t('profile')}</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                     <Link href="/track-order" className="flex items-center gap-2">
                       <History className="h-4 w-4" />
                       <span>{t('orders')}</span>
                     </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/wallet" className="flex items-center gap-2">
                      <Wallet className="h-4 w-4" />
                      <span>Wallet</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                     <Link href="/settings" className="flex items-center gap-2">
                       <Settings className="h-4 w-4" />
                       <span>{t('settings')}</span>
                     </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="flex items-center gap-2">
                    <LogOut className="h-4 w-4" />
                    <span>{t('log_out')}</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-2">
                <Button asChild variant="ghost">
                  <Link href="/login">
                    <LogIn /> {t('login')}
                  </Link>
                </Button>
                <Button asChild>
                  <Link href="/signup">
                    <UserPlus /> {t('sign_up')}
                  </Link>
                </Button>
              </div>
            ))}
        </nav>
      </div>
    </header>
  );
}
