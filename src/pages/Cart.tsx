import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/data/mockData';

const Cart = () => {
  // Mock cart data - in real app this would come from context/state
  const cartItems = [
    {
      id: 1,
      productName: "Açaí Tradicional",
      variant: "500ml",
      toppings: ["Granola", "Banana", "Mel"],
      quantity: 2,
      unitPrice: 1800,
      notes: "Capricha no mel!"
    },
    {
      id: 2,
      productName: "Açaí Premium",
      variant: "300ml",
      toppings: ["Morango", "Granola"],
      quantity: 1,
      unitPrice: 1600,
      notes: ""
    }
  ];

  const deliveryFee = 500; // R$ 5,00
  const subtotal = cartItems.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
  const total = subtotal + deliveryFee;

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Carrinho vazio</h2>
        <p className="text-muted-foreground mb-8">Adicione alguns deliciosos açaís!</p>
        <Button asChild>
          <Link to="/">Ver Cardápio</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Meu Carrinho</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="product-card">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{item.productName}</h3>
                  <p className="text-muted-foreground">{item.variant}</p>
                  {item.toppings.length > 0 && (
                    <p className="text-sm text-primary">
                      + {item.toppings.join(", ")}
                    </p>
                  )}
                  {item.notes && (
                    <p className="text-sm text-muted-foreground italic mt-1">
                      "{item.notes}"
                    </p>
                  )}
                </div>
                <Button variant="ghost" size="icon" className="text-destructive">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Button variant="outline" size="icon">
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="font-semibold w-8 text-center">{item.quantity}</span>
                  <Button variant="outline" size="icon">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="text-right">
                  <div className="price">{formatPrice(item.unitPrice * item.quantity)}</div>
                  <div className="text-sm text-muted-foreground">
                    {formatPrice(item.unitPrice)} cada
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="gradient-card p-6 sticky top-8">
            <h3 className="font-semibold text-lg mb-4">Resumo do Pedido</h3>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxa de entrega</span>
                <span>{formatPrice(deliveryFee)}</span>
              </div>
              <div className="border-t border-border pt-3">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-primary">{formatPrice(total)}</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Button className="w-full" size="lg" asChild>
                <Link to="/checkout">Finalizar Pedido</Link>
              </Button>
              <Button variant="outline" className="w-full" asChild>
                <Link to="/">Continuar Comprando</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;