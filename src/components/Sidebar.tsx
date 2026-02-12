import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard,
  Zap,
  Mail,
  Users,
  Calendar,
  Settings,
  ChevronDown,
  ChevronRight,
  BarChart3,
  MessageSquare,
  Globe,
  Megaphone,
  CreditCard,
  HelpCircle,
  LogOut,
  LogIn,
  Loader2,
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'funnels', label: 'Funnels', icon: Zap },
  { id: 'email', label: 'Email Marketing', icon: Mail },
  { id: 'crm', label: 'CRM Pipeline', icon: Users },
  { id: 'calendar', label: 'Calendar', icon: Calendar },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'conversations', label: 'Conversations', icon: MessageSquare },
  { id: 'websites', label: 'Websites', icon: Globe },
  { id: 'marketing', label: 'Marketing', icon: Megaphone },
];

const bottomItems = [
  { id: 'billing', label: 'Billing', icon: CreditCard },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'help', label: 'Help Center', icon: HelpCircle },
];

const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  setActiveSection,
  collapsed,
  setCollapsed,
}) => {
  const { user, profile, loading, signOut, setShowAuthModal } = useAuth();
  const [expandedGroups, setExpandedGroups] = React.useState<string[]>(['main']);
  const [loggingOut, setLoggingOut] = React.useState(false);

  const toggleGroup = (group: string) => {
    setExpandedGroups((prev) =>
      prev.includes(group) ? prev.filter((g) => g !== group) : [...prev, group]
    );
  };

  const handleSignOut = async () => {
    setLoggingOut(true);
    await signOut();
    setLoggingOut(false);
  };

  return (
    <div
      className={`fixed left-0 top-0 h-full bg-slate-900 border-r border-slate-800 transition-all duration-300 z-50 flex flex-col ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Logo */}
      <div className="p-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
            <Zap className="w-6 h-6 text-white" />
          </div>
          {!collapsed && (
            <div>
              <h1 className="text-white font-bold text-lg">FlowHub</h1>
              <p className="text-slate-400 text-xs">Marketing Platform</p>
            </div>
          )}
        </div>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 overflow-y-auto py-4 px-3">
        {/* Main Menu Group */}
        <div className="mb-4">
          {!collapsed && (
            <button
              onClick={() => toggleGroup('main')}
              className="flex items-center justify-between w-full px-3 py-2 text-slate-400 text-xs uppercase tracking-wider hover:text-slate-300"
            >
              <span>Main Menu</span>
              {expandedGroups.includes('main') ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          )}
          {(collapsed || expandedGroups.includes('main')) && (
            <div className="space-y-1 mt-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative ${
                      isActive
                        ? 'bg-gradient-to-r from-purple-600/20 to-blue-600/20 text-white border border-purple-500/30'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 flex-shrink-0 ${
                        isActive ? 'text-purple-400' : 'group-hover:text-purple-400'
                      }`}
                    />
                    {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-gradient-to-b from-purple-500 to-blue-500 rounded-r-full" />
                    )}
                    {collapsed && (
                      <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-sm rounded-md opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">
                        {item.label}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="border-t border-slate-800 p-3">
        <div className="space-y-1">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600/20 to-blue-600/20 text-white border border-purple-500/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Icon
                  className={`w-5 h-5 flex-shrink-0 ${
                    isActive ? 'text-purple-400' : 'group-hover:text-purple-400'
                  }`}
                />
                {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
                {collapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-sm rounded-md opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Collapse Toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full mt-4 flex items-center justify-center gap-2 px-3 py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
        >
          {collapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <>
              <ChevronDown className="w-5 h-5 rotate-90" />
              <span className="text-sm">Collapse</span>
            </>
          )}
        </button>

        {/* User Profile / Sign In */}
        {loading ? (
          <div className="mt-4 p-3 bg-slate-800/50 rounded-xl flex items-center justify-center">
            <Loader2 className="w-5 h-5 text-slate-400 animate-spin" />
          </div>
        ) : user && profile ? (
          // Logged in user profile
          <div className="mt-4 p-3 bg-slate-800/50 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
                {profile.avatarInitials}
              </div>
              {!collapsed && (
                <>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{profile.fullName}</p>
                    <p className="text-slate-400 text-xs truncate">{profile.email}</p>
                  </div>
                  <button
                    onClick={handleSignOut}
                    disabled={loggingOut}
                    className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors disabled:opacity-50"
                    title="Sign out"
                  >
                    {loggingOut ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <LogOut className="w-4 h-4" />
                    )}
                  </button>
                </>
              )}
            </div>
            {collapsed && (
              <button
                onClick={handleSignOut}
                disabled={loggingOut}
                className="w-full mt-2 p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center"
                title="Sign out"
              >
                {loggingOut ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <LogOut className="w-4 h-4" />
                )}
              </button>
            )}
          </div>
        ) : (
          // Sign in button
          <button
            onClick={() => setShowAuthModal(true)}
            className={`mt-4 w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-medium hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg shadow-purple-500/25 ${
              collapsed ? 'px-2' : ''
            }`}
          >
            <LogIn className="w-5 h-5" />
            {!collapsed && <span>Sign In</span>}
          </button>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
