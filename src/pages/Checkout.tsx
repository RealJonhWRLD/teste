import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, CreditCard, Phone, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/data/mockData';

const Checkout = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    street: '',
    number: '',
    neighborhood: '',
    city: 'São Paulo',
    state: 'SP',
    zip: '',
    deliveryType: 'delivery',
    paymentMethod: 'pix',
    changeFor: ''
  });

  // Mock order data
  const orderTotal = 4300; // R$ 43,00
  const deliveryFee = 500; // R$ 5,00

  const handleSubmit = (e) => {
    e.preventDefault();
    // Generate WhatsApp message
    const message = generateWhatsAppMessage();
    const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Navigate to success page
    navigate('/pedido/sucesso');
  };

  const generateWhatsAppMessage = () => {
    return `🍇 *NOVO PEDIDO - SHEYRAF AÇAÍ*

👤 *Cliente:* ${formData.name}
📱 *WhatsApp:* ${formData.phone}

🛍️ *Itens do Pedido:*
• 2x Açaí Tradicional 500ml + Granola, Banana, Mel
• 1x Açaí Premium 300ml + Morango, Granola

💰 *Resumo Financeiro:*
• Subtotal: ${formatPrice(orderTotal - deliveryFee)}
• Taxa de entrega: ${formatPrice(deliveryFee)}
• *Total: ${formatPrice(orderTotal)}*

🚚 *Entrega:* ${formData.deliveryType === 'delivery' ? 'Delivery' : 'Retirada'}
${formData.deliveryType === 'delivery' ? `📍 *Endereço:* ${formData.street}, ${formData.number} - ${formData.neighborhood}, ${formData.city}/${formData.state} - CEP: ${formData.zip}` : ''}

💳 *Pagamento:* ${getPaymentMethodLabel(formData.paymentMethod)}
${formData.paymentMethod === 'cash' && formData.changeFor ? `💵 *Troco para:* ${formatPrice(parseInt(formData.changeFor) * 100)}` : ''}

⏰ *Pedido realizado em:* ${new Date().toLocaleString('pt-BR')}`;
  };

  const getPaymentMethodLabel = (method) => {
    const labels = {
      cash: 'Dinheiro',
      pix: 'PIX',
      card: 'Cartão na entrega'
    };
    return labels[method] || method;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Finalizar Pedido</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Info */}
          <div className="gradient-card p-6">
            <h3 className="font-semibold text-lg mb-4 flex items-center">
              <User className="mr-2 h-5 w-5" />
              Dados Pessoais
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Nome completo"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="input-acai"
                required
              />
              <input
                type="tel"
                placeholder="WhatsApp (11) 99999-9999"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="input-acai"
                required
              />
            </div>
          </div>

          {/* Delivery Type */}
          <div className="gradient-card p-6">
            <h3 className="font-semibold text-lg mb-4">Tipo de Entrega</h3>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setFormData({...formData, deliveryType: 'delivery'})}
                className={`p-4 rounded-lg border-2 transition-smooth ${
                  formData.deliveryType === 'delivery'
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <MapPin className="h-6 w-6 mx-auto mb-2" />
                <div className="text-center">
                  <div className="font-medium">Delivery</div>
                  <div className="text-sm text-muted-foreground">30-45 min</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setFormData({...formData, deliveryType: 'pickup'})}
                className={`p-4 rounded-lg border-2 transition-smooth ${
                  formData.deliveryType === 'pickup'
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <User className="h-6 w-6 mx-auto mb-2" />
                <div className="text-center">
                  <div className="font-medium">Retirada</div>
                  <div className="text-sm text-muted-foreground">15-20 min</div>
                </div>
              </button>
            </div>
          </div>

          {/* Address (only for delivery) */}
          {formData.deliveryType === 'delivery' && (
            <div className="gradient-card p-6">
              <h3 className="font-semibold text-lg mb-4 flex items-center">
                <MapPin className="mr-2 h-5 w-5" />
                Endereço de Entrega
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="grid grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="Rua"
                    value={formData.street}
                    onChange={(e) => setFormData({...formData, street: e.target.value})}
                    className="input-acai col-span-2"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Nº"
                    value={formData.number}
                    onChange={(e) => setFormData({...formData, number: e.target.value})}
                    className="input-acai"
                    required
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="Bairro"
                    value={formData.neighborhood}
                    onChange={(e) => setFormData({...formData, neighborhood: e.target.value})}
                    className="input-acai"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Cidade"
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                    className="input-acai"
                    required
                  />
                  <input
                    type="text"
                    placeholder="CEP"
                    value={formData.zip}
                    onChange={(e) => setFormData({...formData, zip: e.target.value})}
                    className="input-acai"
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {/* Payment */}
          <div className="gradient-card p-6">
            <h3 className="font-semibold text-lg mb-4 flex items-center">
              <CreditCard className="mr-2 h-5 w-5" />
              Forma de Pagamento
            </h3>
            <div className="space-y-3">
              {[
                { value: 'pix', label: 'PIX', desc: 'Chave PIX será enviada' },
                { value: 'cash', label: 'Dinheiro', desc: 'Pagamento na entrega' },
                { value: 'card', label: 'Cartão', desc: 'Débito/Crédito na entrega' }
              ].map((payment) => (
                <button
                  key={payment.value}
                  type="button"
                  onClick={() => setFormData({...formData, paymentMethod: payment.value})}
                  className={`w-full p-4 rounded-lg border-2 transition-smooth text-left ${
                    formData.paymentMethod === payment.value
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="font-medium">{payment.label}</div>
                  <div className="text-sm text-muted-foreground">{payment.desc}</div>
                </button>
              ))}
            </div>

            {formData.paymentMethod === 'cash' && (
              <div className="mt-4">
                <input
                  type="number"
                  placeholder="Troco para qual valor? (opcional)"
                  value={formData.changeFor}
                  onChange={(e) => setFormData({...formData, changeFor: e.target.value})}
                  className="input-acai w-full"
                />
              </div>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="gradient-card p-6 sticky top-8">
            <h3 className="font-semibold text-lg mb-4">Resumo do Pedido</h3>
            
            <div className="space-y-3 mb-6">
              <div className="text-sm space-y-2">
                <div>2x Açaí Tradicional 500ml</div>
                <div className="text-primary ml-4">+ Granola, Banana, Mel</div>
                <div>1x Açaí Premium 300ml</div>
                <div className="text-primary ml-4">+ Morango, Granola</div>
              </div>
              
              <div className="border-t border-border pt-3 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(orderTotal - deliveryFee)}</span>
                </div>
                {formData.deliveryType === 'delivery' && (
                  <div className="flex justify-between">
                    <span>Taxa de entrega</span>
                    <span>{formatPrice(deliveryFee)}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-lg border-t border-border pt-2">
                  <span>Total</span>
                  <span className="text-primary">{formatPrice(orderTotal)}</span>
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full" size="lg">
              <Phone className="mr-2 h-5 w-5" />
              Enviar via WhatsApp
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;