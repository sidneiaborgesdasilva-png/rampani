import React from 'react';
import { CalendarEvent } from '../types';
import { Coffee, Apple, ShoppingBasket, Utensils, Beer, Home, Info } from 'lucide-react';

const schedule: CalendarEvent[] = [
  { day: 'Segunda', theme: 'Institucional / Saúde', description: 'Comece a semana economizando. Dicas de alimentação.', icon: 'Info' },
  { day: 'Terça', theme: 'Terça Verde', description: 'Foco total em Hortifruti. Frescor e qualidade.', icon: 'Apple' },
  { day: 'Quarta', theme: 'Ofertas Meio de Semana', description: 'Mercearia básica: Arroz, Feijão, Óleo com preço baixo.', icon: 'ShoppingBasket' },
  { day: 'Quinta', theme: 'Massas e Padaria', description: 'Prepare o fim de semana. Macarrão Ninfa e pão fresco.', icon: 'Utensils' },
  { day: 'Sexta', theme: 'Sextou / Bebidas', description: 'Cerveja Moinho Real e petiscos. Ofertas de churrasco.', icon: 'Beer' },
  { day: 'Sábado', theme: 'Ofertas Principais', description: 'Reforço das ofertas da semana + Frete Grátis.', icon: 'ShoppingBasket' },
  { day: 'Domingo', theme: 'Família', description: 'Bom dia e sugestão de almoço em família.', icon: 'Coffee' },
];

const getIcon = (name: string) => {
  switch (name) {
    case 'Apple': return <Apple className="w-5 h-5" />;
    case 'ShoppingBasket': return <ShoppingBasket className="w-5 h-5" />;
    case 'Utensils': return <Utensils className="w-5 h-5" />;
    case 'Beer': return <Beer className="w-5 h-5" />;
    case 'Coffee': return <Coffee className="w-5 h-5" />;
    case 'Info': return <Info className="w-5 h-5" />;
    default: return <Home className="w-5 h-5" />;
  }
};

const ContentCalendar: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Calendário Editorial Semanal</h2>
        <span className="bg-brand-100 text-brand-700 px-3 py-1 rounded-full text-sm font-medium">Ciclo Atual: 28 Out - 03 Nov</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-7 gap-4">
        {schedule.map((event) => (
          <div key={event.day} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col h-full hover:shadow-md transition-shadow cursor-pointer group">
            <div className="bg-gray-50 p-3 border-b border-gray-100 flex items-center justify-between group-hover:bg-brand-50 transition-colors">
              <span className="font-bold text-gray-700 group-hover:text-brand-700">{event.day}</span>
              <div className="text-gray-400 group-hover:text-brand-500">{getIcon(event.icon)}</div>
            </div>
            <div className="p-4 flex-1 flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 w-fit px-2 py-0.5 rounded">
                {event.theme}
              </span>
              <p className="text-sm text-gray-600 leading-relaxed">
                {event.description}
              </p>
            </div>
            <div className="p-3 border-t border-gray-100 mt-auto">
                <button className="w-full text-center text-xs font-medium text-gray-500 hover:text-brand-600 py-1 rounded hover:bg-gray-50 transition">
                    Ver Criativos
                </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mt-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Ações Específicas Ativas</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-green-200 bg-green-50 rounded-lg p-4">
                <h4 className="font-bold text-green-800 mb-2">Cupom PRIMEIRACOMPRA</h4>
                <p className="text-sm text-green-700 mb-3">5% OFF para novos cadastros. Foco em quebrar barreira de entrada.</p>
                <div className="w-full bg-green-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                </div>
                <div className="flex justify-between mt-1 text-xs text-green-700">
                    <span>Usados: 45</span>
                    <span>Meta: 100</span>
                </div>
            </div>

            <div className="border border-orange-200 bg-orange-50 rounded-lg p-4">
                <h4 className="font-bold text-orange-800 mb-2">Kit Churrasco Rampani</h4>
                <p className="text-sm text-orange-700 mb-3">Combo 1-click: Carvão + Carne + Cerveja.</p>
                <div className="w-full bg-orange-200 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full" style={{ width: '72%' }}></div>
                </div>
                <div className="flex justify-between mt-1 text-xs text-orange-700">
                    <span>Vendas: 72</span>
                    <span>Meta: 100</span>
                </div>
            </div>

            <div className="border border-blue-200 bg-blue-50 rounded-lg p-4">
                <h4 className="font-bold text-blue-800 mb-2">Remarketing Carrinho</h4>
                <p className="text-sm text-blue-700 mb-3">Recuperação de carrinhos abandonados via WhatsApp.</p>
                 <div className="w-full bg-blue-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '30%' }}></div>
                </div>
                 <div className="flex justify-between mt-1 text-xs text-blue-700">
                    <span>Recuperado: R$ 4.2k</span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ContentCalendar;
