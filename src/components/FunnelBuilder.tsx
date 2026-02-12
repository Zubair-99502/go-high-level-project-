import React from 'react';
import {
  Plus,
  Search,
  Filter,
  Grid3X3,
  List,
  MoreHorizontal,
  Eye,
  Copy,
  Trash2,
  Edit,
  Zap,
  ShoppingCart,
  Calendar,
  BookOpen,
  Video,
  Gift,
  Users,
  Rocket,
  ArrowRight,
  TrendingUp,
  ExternalLink,
} from 'lucide-react';

const funnelTemplates = [
  {
    id: 1,
    name: 'Product Launch',
    description: 'Perfect for launching new products with maximum impact',
    icon: Rocket,
    color: 'from-purple-500 to-pink-500',
    pages: 5,
    conversions: '4.2%',
    category: 'Sales',
  },
  {
    id: 2,
    name: 'Webinar Registration',
    description: 'Drive registrations for your online events',
    icon: Video,
    color: 'from-blue-500 to-cyan-500',
    pages: 3,
    conversions: '6.8%',
    category: 'Lead Gen',
  },
  {
    id: 3,
    name: 'E-commerce Store',
    description: 'Full shopping experience with cart and checkout',
    icon: ShoppingCart,
    color: 'from-green-500 to-emerald-500',
    pages: 7,
    conversions: '3.1%',
    category: 'Sales',
  },
  {
    id: 4,
    name: 'Lead Magnet',
    description: 'Capture leads with free valuable content',
    icon: Gift,
    color: 'from-orange-500 to-amber-500',
    pages: 2,
    conversions: '8.4%',
    category: 'Lead Gen',
  },
  {
    id: 5,
    name: 'Consultation Booking',
    description: 'Let prospects book calls directly',
    icon: Calendar,
    color: 'from-indigo-500 to-violet-500',
    pages: 3,
    conversions: '5.6%',
    category: 'Booking',
  },
  {
    id: 6,
    name: 'Course Sales',
    description: 'Sell online courses with compelling pages',
    icon: BookOpen,
    color: 'from-rose-500 to-pink-500',
    pages: 4,
    conversions: '3.8%',
    category: 'Sales',
  },
  {
    id: 7,
    name: 'Membership Site',
    description: 'Build recurring revenue with memberships',
    icon: Users,
    color: 'from-teal-500 to-cyan-500',
    pages: 6,
    conversions: '4.5%',
    category: 'Membership',
  },
  {
    id: 8,
    name: 'Flash Sale',
    description: 'Create urgency with limited-time offers',
    icon: Zap,
    color: 'from-yellow-500 to-orange-500',
    pages: 3,
    conversions: '7.2%',
    category: 'Sales',
  },
];

const myFunnels = [
  {
    id: 1,
    name: 'Summer Product Launch',
    status: 'active',
    leads: 2847,
    revenue: 84392,
    conversion: 4.2,
    lastEdited: '2 hours ago',
    thumbnail: 'from-purple-600 to-blue-600',
  },
  {
    id: 2,
    name: 'Free Ebook Download',
    status: 'active',
    leads: 4102,
    revenue: 28471,
    conversion: 2.4,
    lastEdited: '1 day ago',
    thumbnail: 'from-green-600 to-teal-600',
  },
  {
    id: 3,
    name: 'Webinar: Marketing Mastery',
    status: 'draft',
    leads: 0,
    revenue: 0,
    conversion: 0,
    lastEdited: '3 days ago',
    thumbnail: 'from-orange-600 to-red-600',
  },
  {
    id: 4,
    name: 'Black Friday Sale',
    status: 'paused',
    leads: 1523,
    revenue: 45892,
    conversion: 5.8,
    lastEdited: '1 week ago',
    thumbnail: 'from-pink-600 to-purple-600',
  },
];

const FunnelBuilder: React.FC = () => {
  const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [activeTab, setActiveTab] = React.useState<'templates' | 'my-funnels'>('my-funnels');
  const [selectedCategory, setSelectedCategory] = React.useState('All');

  const categories = ['All', 'Sales', 'Lead Gen', 'Booking', 'Membership'];

  const filteredTemplates = funnelTemplates.filter(
    (template) =>
      (selectedCategory === 'All' || template.category === selectedCategory) &&
      template.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredFunnels = myFunnels.filter((funnel) =>
    funnel.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white">Funnel Builder</h1>
          <p className="text-slate-400 mt-1">Create high-converting sales funnels in minutes</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-medium hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg shadow-purple-500/25">
          <Plus className="w-5 h-5" />
          <span>Create New Funnel</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => setActiveTab('my-funnels')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            activeTab === 'my-funnels'
              ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          My Funnels ({myFunnels.length})
        </button>
        <button
          onClick={() => setActiveTab('templates')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            activeTab === 'templates'
              ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          Templates
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search funnels..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
            />
          </div>
          {activeTab === 'templates' && (
            <div className="flex items-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 text-sm rounded-lg transition-all ${
                    selectedCategory === category
                      ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2.5 rounded-lg transition-all ${
              viewMode === 'grid'
                ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Grid3X3 className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2.5 rounded-lg transition-all ${
              viewMode === 'list'
                ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Templates Grid */}
      {activeTab === 'templates' && (
        <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1'}`}>
          {filteredTemplates.map((template) => {
            const Icon = template.icon;
            return (
              <div
                key={template.id}
                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden hover:border-purple-500/30 transition-all duration-300 group"
              >
                {/* Template Preview */}
                <div className={`h-40 bg-gradient-to-br ${template.color} p-6 relative`}>
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="relative z-10 flex items-center justify-center h-full">
                    <Icon className="w-16 h-16 text-white/80" />
                  </div>
                  <div className="absolute top-3 right-3 px-2 py-1 bg-black/30 backdrop-blur-sm rounded-lg text-white text-xs">
                    {template.pages} pages
                  </div>
                </div>
                {/* Template Info */}
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-purple-400 font-medium uppercase tracking-wider">
                      {template.category}
                    </span>
                    <div className="flex items-center gap-1 text-green-400 text-sm">
                      <TrendingUp className="w-4 h-4" />
                      <span>{template.conversions}</span>
                    </div>
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">{template.name}</h3>
                  <p className="text-slate-400 text-sm mb-4">{template.description}</p>
                  <div className="flex items-center gap-2">
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-medium hover:from-purple-700 hover:to-blue-700 transition-all text-sm">
                      <span>Use Template</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button className="p-2.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-xl transition-colors">
                      <Eye className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* My Funnels Grid */}
      {activeTab === 'my-funnels' && (
        <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
          {/* Create New Card */}
          <button className="bg-slate-800/30 border-2 border-dashed border-slate-700 rounded-2xl p-8 flex flex-col items-center justify-center gap-4 hover:border-purple-500/50 hover:bg-slate-800/50 transition-all group min-h-[280px]">
            <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
              <Plus className="w-8 h-8 text-purple-400" />
            </div>
            <div className="text-center">
              <p className="text-white font-semibold text-lg">Create New Funnel</p>
              <p className="text-slate-400 text-sm mt-1">Start from scratch or use a template</p>
            </div>
          </button>

          {/* Existing Funnels */}
          {filteredFunnels.map((funnel) => (
            <div
              key={funnel.id}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden hover:border-purple-500/30 transition-all duration-300 group"
            >
              {/* Funnel Preview */}
              <div className={`h-32 bg-gradient-to-br ${funnel.thumbnail} p-4 relative`}>
                <div className="absolute inset-0 bg-black/30" />
                <div className="relative z-10 flex items-center justify-between">
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                      funnel.status === 'active'
                        ? 'bg-green-500/20 text-green-400'
                        : funnel.status === 'draft'
                        ? 'bg-slate-500/20 text-slate-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}
                  >
                    {funnel.status.charAt(0).toUpperCase() + funnel.status.slice(1)}
                  </span>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 bg-black/30 backdrop-blur-sm rounded-lg text-white hover:bg-black/50 transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 bg-black/30 backdrop-blur-sm rounded-lg text-white hover:bg-black/50 transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 bg-black/30 backdrop-blur-sm rounded-lg text-white hover:bg-black/50 transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
              {/* Funnel Info */}
              <div className="p-5">
                <h3 className="text-white font-semibold text-lg mb-3">{funnel.name}</h3>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-slate-500 text-xs mb-1">Leads</p>
                    <p className="text-white font-semibold">{funnel.leads.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs mb-1">Revenue</p>
                    <p className="text-green-400 font-semibold">${funnel.revenue.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs mb-1">Conv.</p>
                    <p className="text-white font-semibold">{funnel.conversion}%</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                  <span className="text-slate-500 text-sm">Edited {funnel.lastEdited}</span>
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                      <Copy className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FunnelBuilder;
