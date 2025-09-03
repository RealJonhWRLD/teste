import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Clock, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const OrderSuccess = () => {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <div className="max-w-lg mx-auto">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
        
        <h1 className="text-3xl font-bold mb-4">Pedido Enviado!</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Seu pedido foi enviado via WhatsApp. Aguarde nossa confirmação!
        </p>

        <div className="gradient-card p-6 mb-8">
          <h3 className="font-semibold text-lg mb-4">Próximos Passos</h3>
          <div className="space-y-4 text-left">
            <div className="flex items-start space-x-3">
              <MessageCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div>
                <div className="font-medium">Confirmação</div>
                <div className="text-sm text-muted-foreground">
                  Confirmaremos seu pedido via WhatsApp em até 5 minutos
                </div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Clock className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div>
                <div className="font-medium">Preparo</div>
                <div className="text-sm text-muted-foreground">
                  Seu açaí ficará pronto em 15-20 minutos
                </div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div>
                <div className="font-medium">Entrega</div>
                <div className="text-sm text-muted-foreground">
                  Entregamos em até 30-45 minutos
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <Button asChild size="lg" className="w-full">
            <Link to="/">Fazer Novo Pedido</Link>
          </Button>
          <Button variant="outline" asChild className="w-full">
            <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-5 w-5" />
              Abrir WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;