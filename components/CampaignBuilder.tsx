import React, { useState } from 'react';
import { Sparkles, Copy, Loader2, CheckCircle, ShoppingBag } from 'lucide-react';
import { generateAdCopy } from '../services/geminiService';
import { PersonaType, GeneratedContent, ProductPromo } from '../types';

const CampaignBuilder: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [productName, setProductName] = useState('Arroz Ideal 5kg');
  const [originalPrice, setOriginalPrice] = useState('25.99');
  const [discountPrice, setDiscountPrice] = useState('18.99');
  const [selectedPersona, setSelectedPersona] = useState<PersonaType>(PersonaType.DEAL_HUNTER);
  const [result, setResult] = useState<GeneratedContent | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setResult(null);
    
    const product: ProductPromo = {
      name: productName,
      originalPrice: parseFloat(originalPrice),
      discountPrice: parseFloat(discountPrice)
    };

    const content = await generateAdCopy(product, selectedPersona);
    setResult(content);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-brand-600" />
          Gerador de Ofertas AI
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Dados do Produto</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Nome do Produto</label>
              <input 
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
                placeholder="Ex: Cerveja Moinho Real"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Preço Original (R$)</label>
                <input 
                  type="number"
                  step="0.01"
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-brand-600 mb-1">Preço Oferta (R$)</label>
                <input 
                  type="number"
                  step="0.01"
                  value={discountPrice}
                  onChange={(e) => setDiscountPrice(e.target.value)}
                  className="w-full px-4 py-2 border border-brand-300 bg-brand-50 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none font-semibold text-brand-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">Público Alvo (Persona)</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => setSelectedPersona(PersonaType.DEAL_HUNTER)}
                  className={`px-4 py-3 rounded-lg border text-left transition-all ${
                    selectedPersona === PersonaType.DEAL_HUNTER
                      ? 'border-brand-500 bg-brand-50 text-brand-700 ring-1 ring-brand-500'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="font-semibold text-sm">Caçador de Ofertas</div>
                  <div className="text-xs opacity-75">Foco em preço baixo e desconto.</div>
                </button>
                <button
                  onClick={() => setSelectedPersona(PersonaType.CONVENIENCE)}
                  className={`px-4 py-3 rounded-lg border text-left transition-all ${
                    selectedPersona === PersonaType.CONVENIENCE
                      ? 'border-brand-500 bg-brand-50 text-brand-700 ring-1 ring-brand-500'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="font-semibold text-sm">Cliente Conveniência</div>
                  <div className="text-xs opacity-75">Foco em entrega e tempo.</div>
                </button>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full mt-4 bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
              {loading ? 'Gerando Conteúdo...' : 'Gerar Anúncio'}
            </button>
          </div>
        </div>

        {/* Output Section */}
        <div className="bg-gray-50 rounded-xl border border-gray-200 p-6 flex flex-col h-full">
           <h3 className="text-lg font-semibold mb-4 text-gray-700">Prévia do Anúncio</h3>
           
           {!result && !loading && (
             <div className="flex-1 flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-300 rounded-lg p-8">
               <ShoppingBag className="w-12 h-12 mb-3 opacity-50" />
               <p>Preencha os dados e clique em gerar.</p>
             </div>
           )}

           {loading && (
             <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
               <Loader2 className="w-10 h-10 animate-spin text-brand-500 mb-3" />
               <p>A IA está criando o texto perfeito...</p>
             </div>
           )}

           {result && (
             <div className="space-y-6 animate-fade-in">
                {/* Mock Phone Preview */}
                <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100 max-w-sm mx-auto">
                  <div className="bg-gray-100 h-48 flex items-center justify-center relative">
                    <img 
                      src={`https://picsum.photos/seed/${productName}/400/300`} 
                      alt="Product" 
                      className="w-full h-full object-cover opacity-90"
                    />
                    <div className="absolute bottom-2 right-2 bg-brand-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                      -{Math.round((1 - parseFloat(discountPrice)/parseFloat(originalPrice)) * 100)}% OFF
                    </div>
                    <div className="absolute top-0 left-0 w-full p-4 bg-gradient-to-b from-black/50 to-transparent">
                        <h4 className="text-white font-bold text-xl drop-shadow-md">{result.headline}</h4>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-bold">R</div>
                        <span className="font-semibold text-sm">Supermercado Rampani</span>
                    </div>
                    <p className="text-sm text-gray-700 whitespace-pre-wrap mb-3">{result.caption}</p>
                    <p className="text-brand-600 text-xs font-medium">{result.hashtags.map(t => `#${t.replace('#','')} `)}</p>
                    
                    <div className="mt-4 pt-4 border-t border-gray-100">
                        <button className="w-full bg-blue-500 text-white py-2 rounded font-medium text-sm hover:bg-blue-600 transition">
                            {result.callToAction}
                        </button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                    <button className="text-gray-500 hover:text-brand-600 flex items-center gap-2 text-sm transition">
                        <Copy className="w-4 h-4" /> Copiar Texto
                    </button>
                </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default CampaignBuilder;
