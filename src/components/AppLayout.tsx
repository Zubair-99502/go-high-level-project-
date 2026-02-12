import React from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { useIsMobile } from '@/hooks/use-mobile';
import { AuthProvider } from '@/contexts/AuthContext';
import Sidebar from './Sidebar';
import Dashboard from './Dashboard';
import FunnelBuilder from './FunnelBuilder';
import EmailMarketing from './EmailMarketing';
import CRMPipeline from './CRMPipeline';
import CalendarScheduler from './CalendarScheduler';
import Settings from './Settings';
import Analytics from './Analytics';
import Conversations from './Conversations';
import Websites from './Websites';
import Marketing from './Marketing';
import Billing from './Billing';
import HelpCenter from './HelpCenter';
import AuthModal from './AuthModal';

const AppContent: React.FC = () => {
  const { sidebarOpen, toggleSidebar } = useAppContext();
  const isMobile = useIsMobile();
  const [activeSection, setActiveSection] = React.useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'funnels':
        return <FunnelBuilder />;
      case 'email':
        return <EmailMarketing />;
      case 'crm':
        return <CRMPipeline />;
      case 'calendar':
        return <CalendarScheduler />;
      case 'settings':
        return <Settings />;
      case 'analytics':
        return <Analytics />;
      case 'conversations':
        return <Conversations />;
      case 'websites':
        return <Websites />;
      case 'marketing':
        return <Marketing />;
      case 'billing':
        return <Billing />;
      case 'help':
        return <HelpCenter />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Auth Modal */}
      <AuthModal />

      {/* Sidebar */}
      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />

      {/* Main Content */}
      <div
        className={`transition-all duration-300 ${
          sidebarCollapsed ? 'ml-20' : 'ml-64'
        }`}
      >
        <main className="min-h-screen">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

const AppLayout: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default AppLayout;
