import React from 'react';
import {
  Plus,
  Search,
  Globe,
  Eye,
  Edit,
  Copy,
  Trash2,
  MoreHorizontal,
  ExternalLink,
  TrendingUp,
  Users,
  Clock,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';

const websites = [
  {
    id: 1,
    name: 'Main Marketing Site',
    domain: 'www.flowhub.com',
    status: 'published',
    visitors: 45892,
    pages: 12,
    lastUpdated: '2 hours ago',
    thumbnail: 'from-purple-600 to-blue-600',
  },
  {
    id: 2,
    name: 'Product Launch Landing',
    domain: 'launch.flowhub.com',
    status: 'published',
    visitors: 28934,
    pages: 5,
    lastUpdated: '1 day ago',
    thumbnail: 'from-pink-600 to-purple-600',
  },
  {
    id: 3,
    name: 'Webinar Registration',
    domain: 'webinar.flowhub.com',
    status: 'published',
    visitors: 15234,
    pages: 3,
    lastUpdated: '3 days ago',
    thumbnail: 'from-green-600 to-teal-600',
  },
  {
    id: 4,
    name: 'Black Friday Campaign',
    domain: 'deals.flowhub.com',
    status: 'draft',
    visitors: 0,
    pages: 4,
    lastUpdated: '1 week ago',
    thumbnail: 'from-orange-600 to-red-600',
  },
  {
    id: 5,
    name: 'Customer Portal',
    domain: 'portal.flowhub.com',
    status: 'published',
    visitors: 12847,
    pages: 8,
    lastUpdated: '5 hours ago',
    thumbnail: 'from-blue-600 to-cyan-600',
  },
  {
    id: 6,
    name: 'Partner Program',
    domain: 'partners.flowhub.com',
    status: 'maintenance',
    visitors: 3421,
    pages: 6,
    lastUpdated: '2 days ago',
    thumbnail: 'from-indigo-600 to-purple-600',
  },
];

const templates = [
  { id: 1, name: 'SaaS Landing', category: 'Business', color: 'from-purple-500 to-blue-500' },
  { id: 2, name: 'E-commerce Store', category: 'Shopping', color: 'from-green-500 to-teal-500' },
  { id: 3, name: 'Portfolio', category: 'Personal', color: 'from-pink-500 to-rose-500' },
  { id: 4, name: 'Event Page', category: 'Events', color: 'from-orange-500 to-amber-500' },
];

const Websites: React.FC = () => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showNewSite, setShowNewSite] = React.useState(false);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 bg-green-500/20 text-green-400 rounded-lg text-xs font-medium">
            <CheckCircle className="w-3.5 h-3.5" />
            Published
          </span>
        );
      case 'draft':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-500/20 text-slate-400 rounded-lg text-xs font-medium">
            <Edit className="w-3.5 h-3.5" />
            Draft
          </span>
        );
      case 'maintenance':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 bg-yellow-500/20 text-yellow-400 rounded-lg text-xs font-medium">
            <AlertCircle className="w-3.5 h-3.5" />
            Maintenance
          </span>
        );
      default:
        return null;
    }
  };

  const filteredWebsites = websites.filter(
    (site) =>
      site.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      site.domain.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white">Websites</h1>
          <p className="text-slate-400 mt-1">Build and manage your websites and landing pages</p>
        </div>
        <button
          onClick={() => setShowNewSite(true)}
          className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-medium hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg shadow-purple-500/25"
        >
          <Plus className="w-5 h-5" />
          <span>Create Website</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 mb-8">
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-purple-500/10">
              <Globe className="w-5 h-5 text-purple-400" />
            </div>
            <TrendingUp className="w-4 h-4 text-green-400" />
          </div>
          <p className="text-slate-400 text-sm mb-1">Total Websites</p>
          <p className="text-2xl font-bold text-white">{websites.length}</p>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10">
              <Users className="w-5 h-5 text-blue-400" />
            </div>
            <TrendingUp className="w-4 h-4 text-green-400" />
          </div>
          <p className="text-slate-400 text-sm mb-1">Total Visitors</p>
          <p className="text-2xl font-bold text-white">
            {websites.reduce((sum, site) => sum + site.visitors, 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-green-500/10">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
          </div>
          <p className="text-slate-400 text-sm mb-1">Published Sites</p>
          <p className="text-2xl font-bold text-white">
            {websites.filter((site) => site.status === 'published').length}
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search websites..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
          />
        </div>
      </div>

      {/* Websites Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredWebsites.map((site) => (
          <div
            key={site.id}
            className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden hover:border-purple-500/30 transition-all duration-300 group"
          >
            {/* Preview */}
            <div className={`h-40 bg-gradient-to-br ${site.thumbnail} p-4 relative`}>
              <div className="absolute inset-0 bg-black/20" />
              <div className="relative z-10 flex items-center justify-between">
                {getStatusBadge(site.status)}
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
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center gap-2 text-white/80 text-sm">
                  <Globe className="w-4 h-4" />
                  <span>{site.domain}</span>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="p-5">
              <h3 className="text-white font-semibold text-lg mb-3">{site.name}</h3>
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div>
                  <p className="text-slate-500 text-xs mb-1">Visitors</p>
                  <p className="text-white font-semibold">{site.visitors.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-xs mb-1">Pages</p>
                  <p className="text-white font-semibold">{site.pages}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-xs mb-1">Updated</p>
                  <p className="text-white font-semibold text-sm">{site.lastUpdated}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-4 border-t border-slate-700">
                <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-purple-600/20 text-purple-400 rounded-lg text-sm font-medium hover:bg-purple-600/30 transition-colors">
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
                <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                  <ExternalLink className="w-4 h-4" />
                </button>
                <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                  <Copy className="w-4 h-4" />
                </button>
                <button className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Create New Card */}
        <button
          onClick={() => setShowNewSite(true)}
          className="bg-slate-800/30 border-2 border-dashed border-slate-700 rounded-2xl p-8 flex flex-col items-center justify-center gap-4 hover:border-purple-500/50 hover:bg-slate-800/50 transition-all group min-h-[320px]"
        >
          <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
            <Plus className="w-8 h-8 text-purple-400" />
          </div>
          <div className="text-center">
            <p className="text-white font-semibold text-lg">Create New Website</p>
            <p className="text-slate-400 text-sm mt-1">Start from scratch or use a template</p>
          </div>
        </button>
      </div>

      {/* New Website Modal */}
      {showNewSite && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowNewSite(false)}
        >
          <div
            className="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold text-white mb-6">Create New Website</h2>

            <div className="mb-6">
              <label className="block text-slate-400 text-sm mb-2">Website Name</label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-all"
                placeholder="My Awesome Website"
              />
            </div>

            <div className="mb-6">
              <label className="block text-slate-400 text-sm mb-3">Choose a Template</label>
              <div className="grid grid-cols-2 gap-4">
                {templates.map((template) => (
                  <button
                    key={template.id}
                    className="p-4 bg-slate-700/50 border border-slate-600 rounded-xl hover:border-purple-500/50 transition-all text-left group"
                  >
                    <div className={`h-24 bg-gradient-to-br ${template.color} rounded-lg mb-3`} />
                    <p className="text-white font-medium">{template.name}</p>
                    <p className="text-slate-400 text-sm">{template.category}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowNewSite(false)}
                className="flex-1 px-4 py-3 bg-slate-700 text-white rounded-xl font-medium hover:bg-slate-600 transition-all"
              >
                Cancel
              </button>
              <button className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-medium hover:from-purple-700 hover:to-blue-700 transition-all">
                Create Website
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Websites;
