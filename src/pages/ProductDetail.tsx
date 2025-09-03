import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Minus, Plus, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { products, toppings, formatPrice } from '@/data/mockData';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const [selectedVariant, setSelectedVariant] = useState(product?.variants[0]);
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  if (!product) {
    return <div className="container mx-auto px-4 py-8">Produto não encontrado</div>;
  }

  const availableToppings = toppings.filter(t => 
    product.allowedToppings.includes(t.id)
  );

  const toppingsTotal = selectedToppings.reduce((sum, toppingId) => {
    const topping = toppings.find(t => t.id === toppingId);
    return sum + (topping?.priceCents || 0);
  }, 0);

  const itemTotal = (selectedVariant?.priceCents || 0) + toppingsTotal;
  const total = itemTotal * quantity;

  const toggleTopping = (toppingId) => {
    setSelectedToppings(prev => 
      prev.includes(toppingId) 
        ? prev.filter(id => id !== toppingId)
        : [...prev, toppingId]
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="aspect-square bg-muted rounded-xl overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <p className="text-muted-foreground text-lg">{product.description}</p>
          </div>

          {/* Variants */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Escolha o tamanho:</h3>
            <div className="grid grid-cols-1 gap-2">
              {product.variants.map((variant) => (
                <button
                  key={variant.id}
                  onClick={() => setSelectedVariant(variant)}
                  className={`p-4 rounded-lg border-2 transition-smooth text-left ${
                    selectedVariant?.id === variant.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{variant.label}</span>
                    <span className="price">{formatPrice(variant.priceCents)}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Toppings */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Adicionais:</h3>
            <div className="grid grid-cols-2 gap-2">
              {availableToppings.map((topping) => (
                <button
                  key={topping.id}
                  onClick={() => toggleTopping(topping.id)}
                  className={`p-3 rounded-lg border-2 transition-smooth text-left ${
                    selectedToppings.includes(topping.id)
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{topping.name}</span>
                    <span className="price-small">+{formatPrice(topping.priceCents)}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Observações:</h3>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Alguma observação especial?"
              className="input-acai w-full h-20 resize-none"
            />
          </div>

          {/* Quantity */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Quantidade:</h3>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="text-xl font-semibold w-8 text-center">{quantity}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Total and Add to Cart */}
          <div className="border-t border-border pt-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xl font-semibold">Total:</span>
              <span className="text-2xl font-bold text-primary">
                {formatPrice(total)}
              </span>
            </div>
            <Button className="w-full" size="lg">
              <ShoppingCart className="mr-2 h-5 w-5" />
              Adicionar ao Carrinho
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;