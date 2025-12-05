import React, { useState } from 'react';
import { LayoutDashboard, Calendar, PenTool, Store, LogOut, Menu, X } from 'lucide-react';
import Dashboard from './components/Dashboard';
import ContentCalendar from './components/ContentCalendar';
import CampaignBuilder from './components/CampaignBuilder';

enum View {
  DASHBOARD = 'Dashboard',
  CALENDAR = 'Calendário',
  CAMPAIGNS = 'Criar Anúncios',
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return <Dashboard />;
      case View.CALENDAR:
        return <ContentCalendar />;
      case View.CAMPAIGNS:
        return <CampaignBuilder />;
      default:
        return <Dashboard />;
    }
  };

  const NavItem = ({ view, icon: Icon }: { view: View; icon: React.ElementType }) => (
    <button
      onClick={() => {
        setCurrentView(view);
        setIsSidebarOpen(false);
      }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
        currentView === view
          ? 'bg-brand-50 text-brand-600 font-semibold'
          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span>{view}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar for Desktop */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-full flex flex-col">
          <div className="p-6 border-b border-gray-100 flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-600 rounded-lg flex items-center justify-center shadow-md">
              <Store className="text-white w-6 h-6" />
            </div>
            <div>
                <h1 className="text-xl font-bold text-gray-900 leading-none">Rampani</h1>
                <span className="text-xs text-gray-500 font-medium">Marketing OS</span>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden ml-auto text-gray-500">
                <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex-1 p-4 space-y-2">
            <NavItem view={View.DASHBOARD} icon={LayoutDashboard} />
            <NavItem view={View.CALENDAR} icon={Calendar} />
            <NavItem view={View.CAMPAIGNS} icon={PenTool} />
          </nav>

          <div className="p-4 border-t border-gray-100">
            <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <p className="text-xs text-gray-500 mb-1">Status da Meta (Frete)</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-brand-500 h-2 rounded-full" style={{ width: '68%' }}></div>
                </div>
                <div className="flex justify-between mt-1 text-xs font-semibold text-gray-700">
                    <span>R$ 134,50</span>
                    <span>R$ 120,00</span>
                </div>
            </div>
            <button className="w-full flex items-center gap-3 px-4 py-2 text-gray-500 hover:text-red-600 transition-colors text-sm">
              <LogOut className="w-4 h-4" />
              <span>Sair</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header */}
        <header className="lg:hidden bg-white border-b border-gray-200 p-4 flex items-center justify-between">
           <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-600 rounded flex items-center justify-center">
              <Store className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-gray-900">Rampani</span>
           </div>
           <button onClick={() => setIsSidebarOpen(true)} className="text-gray-600">
             <Menu className="w-6 h-6" />
           </button>
        </header>

        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {renderView()}
          </div>
        </main>
      </div>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
