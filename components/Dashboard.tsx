import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, Legend 
} from 'recharts';
import { TrendingUp, Users, ShoppingCart, Truck } from 'lucide-react';

const salesData = [
  { name: 'Seg', instagram: 4000, whatsapp: 2400, site: 2400 },
  { name: 'Ter', instagram: 3000, whatsapp: 1398, site: 2210 },
  { name: 'Qua', instagram: 5000, whatsapp: 3800, site: 2290 },
  { name: 'Qui', instagram: 4780, whatsapp: 3908, site: 2000 },
  { name: 'Sex', instagram: 7890, whatsapp: 4800, site: 4181 },
  { name: 'Sab', instagram: 8390, whatsapp: 5800, site: 5500 },
  { name: 'Dom', instagram: 6490, whatsapp: 4300, site: 5100 },
];

const kpiData = [
  { 
    title: 'Ticket Médio', 
    value: 'R$ 134,50', 
    target: 'Meta: R$ 120,00', 
    trend: '+12%', 
    icon: TrendingUp,
    color: 'text-green-600',
    bg: 'bg-green-100'
  },
  { 
    title: 'Pedidos Online', 
    value: '245', 
    target: 'Últimos 7 dias', 
    trend: '+5%', 
    icon: ShoppingCart,
    color: 'text-blue-600',
    bg: 'bg-blue-100'
  },
  { 
    title: 'Frete Grátis', 
    value: '68%', 
    target: '% Pedidos > R$120', 
    trend: '+8%', 
    icon: Truck,
    color: 'text-brand-600',
    bg: 'bg-brand-100'
  },
  { 
    title: 'Novos Clientes', 
    value: '84', 
    target: 'Origem: Meta Ads', 
    trend: '+24%', 
    icon: Users,
    color: 'text-purple-600',
    bg: 'bg-purple-100'
  },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Visão Geral da Estratégia</h2>
      
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiData.map((kpi, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">{kpi.title}</p>
              <h3 className="text-2xl font-bold text-gray-800">{kpi.value}</h3>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">{kpi.trend}</span>
                <span className="text-xs text-gray-400">{kpi.target}</span>
              </div>
            </div>
            <div className={`p-3 rounded-lg ${kpi.bg}`}>
              <kpi.icon className={`w-6 h-6 ${kpi.color}`} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">Vendas por Canal (Semanal)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#f3f4f6' }}
                />
                <Legend iconType="circle" />
                <Bar dataKey="site" name="Site/App" fill="#ef4444" radius={[4, 4, 0, 0]} />
                <Bar dataKey="whatsapp" name="WhatsApp" fill="#22c55e" radius={[4, 4, 0, 0]} />
                <Bar dataKey="instagram" name="Instagram" fill="#e1306c" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Traffic Trend */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">Tráfego no Site vs. Conversão</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280' }} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}/>
                <Legend iconType="circle" />
                <Line type="monotone" dataKey="instagram" name="Visitas" stroke="#ef4444" strokeWidth={3} dot={{ r: 4, fill: '#ef4444' }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="site" name="Pedidos" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
