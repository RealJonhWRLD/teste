import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Home, User, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Layout = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 gradient-acai rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="font-bold text-xl">Sheyraf Açaí</span>
          </Link>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" asChild>
              <Link to="/carrinho">
                <ShoppingCart className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
        <div className="grid grid-cols-4 h-16">
          <Link to="/" className="flex flex-col items-center justify-center space-y-1 transition-smooth hover:bg-accent">
            <Home className="h-5 w-5" />
            <span className="text-xs">Início</span>
          </Link>
          <Link to="/busca" className="flex flex-col items-center justify-center space-y-1 transition-smooth hover:bg-accent">
            <Search className="h-5 w-5" />
            <span className="text-xs">Buscar</span>
          </Link>
          <Link to="/carrinho" className="flex flex-col items-center justify-center space-y-1 transition-smooth hover:bg-accent">
            <ShoppingCart className="h-5 w-5" />
            <span className="text-xs">Carrinho</span>
          </Link>
          <Link to="/admin" className="flex flex-col items-center justify-center space-y-1 transition-smooth hover:bg-accent">
            <User className="h-5 w-5" />
            <span className="text-xs">Admin</span>
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default Layout;