import React from 'react';
import { 
  ShoppingBag, 
  DollarSign, 
  Clock, 
  TrendingUp,
  Package,
  Users,
  Settings,
  BarChart3
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/data/mockData';

const Dashboard = () => {
  // Mock data
  const todayStats = {
    orders: 23,
    revenue: 87650, // R$ 876,50
    avgTicket: 3810, // R$ 38,10
    pendingOrders: 5
  };

  const recentOrders = [
    {
      id: '#001',
      customer: 'Maria Silva',
      items: 'Açaí Tradicional 500ml + toppings',
      total: 1800,
      status: 'preparing',
      time: '14:30'
    },
    {
      id: '#002',
      customer: 'João Santos',
      items: 'Combo Família',
      total: 4500,
      status: 'ready',
      time: '14:25'
    },
    {
      id: '#003',
      customer: 'Ana Costa',
      items: 'Açaí Premium 300ml + Morango',
      total: 1950,
      status: 'delivered',
      time: '14:15'
    }
  ];

  const getStatusBadge = (status) => {
    const badges = {
      preparing: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30',
      ready: 'bg-blue-500/20 text-blue-500 border-blue-500/30',
      delivered: 'bg-green-500/20 text-green-500 border-green-500/30'
    };
    
    const labels = {
      preparing: 'Preparando',
      ready: 'Pronto',
      delivered: 'Entregue'
    };

    return (
      <span className={`px-2 py-1 rounded-md text-xs font-medium border ${badges[status]}`}>
        {labels[status]}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Sheyraf Açaí - Admin</h1>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <Settings className="mr-2 h-4 w-4" />
              Configurações
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="gradient-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pedidos Hoje</p>
                <p className="text-2xl font-bold">{todayStats.orders}</p>
              </div>
              <ShoppingBag className="h-8 w-8 text-primary" />
            </div>
          </div>
          
          <div className="gradient-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Faturamento</p>
                <p className="text-2xl font-bold">{formatPrice(todayStats.revenue)}</p>
              </div>
              <DollarSign className="h-8 w-8 text-primary" />
            </div>
          </div>
          
          <div className="gradient-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Ticket Médio</p>
                <p className="text-2xl font-bold">{formatPrice(todayStats.avgTicket)}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
          </div>
          
          <div className="gradient-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pendentes</p>
                <p className="text-2xl font-bold">{todayStats.pendingOrders}</p>
              </div>
              <Clock className="h-8 w-8 text-primary" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Orders */}
          <div className="gradient-card p-6">
            <h3 className="font-semibold text-lg mb-4">Pedidos Recentes</h3>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 bg-background rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium">{order.id} - {order.customer}</span>
                      <span className="text-sm text-muted-foreground">{order.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{order.items}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">{formatPrice(order.total)}</span>
                      {getStatusBadge(order.status)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              Ver Todos os Pedidos
            </Button>
          </div>

          {/* Quick Actions */}
          <div className="gradient-card p-6">
            <h3 className="font-semibold text-lg mb-4">Ações Rápidas</h3>
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="h-20 flex-col">
                <Package className="h-6 w-6 mb-2" />
                <span>Produtos</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <ShoppingBag className="h-6 w-6 mb-2" />
                <span>Pedidos</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <Users className="h-6 w-6 mb-2" />
                <span>Categorias</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <BarChart3 className="h-6 w-6 mb-2" />
                <span>Relatórios</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;