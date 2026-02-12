import React from 'react';
import {
  Plus,
  Search,
  Megaphone,
  Target,
  Zap,
  Play,
  Pause,
  MoreHorizontal,
  TrendingUp,
  Users,
  DollarSign,
  Eye,
  Edit,
  Copy,
  Trash2,
  ArrowRight,
  CheckCircle,
  Clock,
  AlertCircle,
} from 'lucide-react';

const campaigns = [
  {
    id: 1,
    name: 'Summer Product Launch',
    type: 'Multi-channel',
    status: 'active',
    budget: 5000,
    spent: 3247,
    leads: 892,
    conversions: 47,
    roi: 324,
    startDate: 'Jan 15, 2026',
    endDate: 'Feb 15, 2026',
  },
  {
    id: 2,
    name: 'Retargeting Campaign',
    type: 'Paid Ads',
    status: 'active',
    budget: 2500,
    spent: 1892,
    leads: 421,
    conversions: 28,
    roi: 256,
    startDate: 'Jan 10, 2026',
    endDate: 'Jan 31, 2026',
  },
  {
    id: 3,
    name: 'Email Nurture Sequence',
    type: 'Email',
    status: 'active',
    budget: 0,
    spent: 0,
    leads: 1247,
    conversions: 89,
    roi: 0,
    startDate: 'Jan 1, 2026',
    endDate: 'Ongoing',
  },
  {
    id: 4,
    name: 'Social Media Blitz',
    type: 'Social',
    status: 'paused',
    budget: 3000,
    spent: 1500,
    leads: 312,
    conversions: 15,
    roi: 145,
    startDate: 'Dec 20, 2025',
    endDate: 'Jan 20, 2026',
  },
  {
    id: 5,
    name: 'Webinar Promotion',
    type: 'Multi-channel',
    status: 'scheduled',
    budget: 1500,
    spent: 0,
    leads: 0,
    conversions: 0,
    roi: 0,
    startDate: 'Feb 1, 2026',
    endDate: 'Feb 28, 2026',
  },
];

const automations = [
  {
    id: 1,
    name: 'Welcome Email Sequence',
    trigger: 'New subscriber',
    actions: 5,
    status: 'active',
    runs: 4521,
  },
  {
    id: 2,
    name: 'Abandoned Cart Recovery',
    trigger: 'Cart abandoned',
    actions: 3,
    status: 'active',
    runs: 1892,
  },
  {
    id: 3,
    name: 'Lead Scoring Update',
    trigger: 'Page visit',
    actions: 2,
    status: 'active',
    runs: 12847,
  },
  {
    id: 4,
    name: 'Re-engagement Campaign',
    trigger: 'Inactive 30 days',
    actions: 4,
    status: 'paused',
    runs: 892,
  },
  {
    id: 5,
    name: 'Post-Purchase Follow-up',
    trigger: 'Purchase completed',
    actions: 3,
    status: 'active',
    runs: 2341,
  },
];

const Marketing: React.FC = () => {
  const [activeTab, setActiveTab] = React.useState<'campaigns' | 'automations'>('campaigns');
  const [searchQuery, setSearchQuery] = React.useState('');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 bg-green-500/20 text-green-400 rounded-lg text-xs font-medium">
            <Play className="w-3.5 h-3.5" />
            Active
          </span>
        );
      case 'paused':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 bg-yellow-500/20 text-yellow-400 rounded-lg text-xs font-medium">
            <Pause className="w-3.5 h-3.5" />
            Paused
          </span>
        );
      case 'scheduled':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-500/20 text-blue-400 rounded-lg text-xs font-medium">
            <Clock className="w-3.5 h-3.5" />
            Scheduled
          </span>
        );
      default:
        return null;
    }
  };

  const filteredCampaigns = campaigns.filter((campaign) =>
    campaign.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredAutomations = automations.filter((automation) =>
    automation.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white">Marketing</h1>
          <p className="text-slate-400 mt-1">Manage campaigns and marketing automations</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-medium hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg shadow-purple-500/25">
          <Plus className="w-5 h-5" />
          <span>Create Campaign</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-purple-500/10">
              <Megaphone className="w-5 h-5 text-purple-400" />
            </div>
            <TrendingUp className="w-4 h-4 text-green-400" />
          </div>
          <p className="text-slate-400 text-sm mb-1">Active Campaigns</p>
          <p className="text-2xl font-bold text-white">
            {campaigns.filter((c) => c.status === 'active').length}
          </p>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-green-500/10">
              <DollarSign className="w-5 h-5 text-green-400" />
            </div>
            <TrendingUp className="w-4 h-4 text-green-400" />
          </div>
          <p className="text-slate-400 text-sm mb-1">Total Budget</p>
          <p className="text-2xl font-bold text-white">
            ${campaigns.reduce((sum, c) => sum + c.budget, 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10">
              <Users className="w-5 h-5 text-blue-400" />
            </div>
            <TrendingUp className="w-4 h-4 text-green-400" />
          </div>
          <p className="text-slate-400 text-sm mb-1">Total Leads</p>
          <p className="text-2xl font-bold text-white">
            {campaigns.reduce((sum, c) => sum + c.leads, 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-orange-500/10">
              <Zap className="w-5 h-5 text-orange-400" />
            </div>
          </div>
          <p className="text-slate-400 text-sm mb-1">Active Automations</p>
          <p className="text-2xl font-bold text-white">
            {automations.filter((a) => a.status === 'active').length}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => setActiveTab('campaigns')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            activeTab === 'campaigns'
              ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          Campaigns ({campaigns.length})
        </button>
        <button
          onClick={() => setActiveTab('automations')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            activeTab === 'automations'
              ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          Automations ({automations.length})
        </button>
      </div>

      {/* Search */}
      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder={`Search ${activeTab}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
          />
        </div>
      </div>

      {/* Campaigns Table */}
      {activeTab === 'campaigns' && (
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-4 px-6 text-slate-400 text-sm font-medium">Campaign</th>
                  <th className="text-left py-4 px-6 text-slate-400 text-sm font-medium">Status</th>
                  <th className="text-left py-4 px-6 text-slate-400 text-sm font-medium">Budget</th>
                  <th className="text-left py-4 px-6 text-slate-400 text-sm font-medium">Leads</th>
                  <th className="text-left py-4 px-6 text-slate-400 text-sm font-medium">Conversions</th>
                  <th className="text-left py-4 px-6 text-slate-400 text-sm font-medium">ROI</th>
                  <th className="text-left py-4 px-6 text-slate-400 text-sm font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCampaigns.map((campaign) => (
                  <tr
                    key={campaign.id}
                    className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors"
                  >
                    <td className="py-4 px-6">
                      <div>
                        <p className="text-white font-medium">{campaign.name}</p>
                        <p className="text-slate-400 text-sm">{campaign.type}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6">{getStatusBadge(campaign.status)}</td>
                    <td className="py-4 px-6">
                      <div>
                        <p className="text-white">${campaign.spent.toLocaleString()}</p>
                        <p className="text-slate-500 text-sm">of ${campaign.budget.toLocaleString()}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-white">{campaign.leads.toLocaleString()}</td>
                    <td className="py-4 px-6 text-white">{campaign.conversions}</td>
                    <td className="py-4 px-6">
                      {campaign.roi > 0 ? (
                        <span className="text-green-400 font-medium">+{campaign.roi}%</span>
                      ) : (
                        <span className="text-slate-500">-</span>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-1">
                        <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Automations Grid */}
      {activeTab === 'automations' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAutomations.map((automation) => (
            <div
              key={automation.id}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:border-purple-500/30 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-purple-500/10">
                  <Zap className="w-6 h-6 text-purple-400" />
                </div>
                {getStatusBadge(automation.status)}
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{automation.name}</h3>
              <p className="text-slate-400 text-sm mb-4">Trigger: {automation.trigger}</p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-slate-500 text-xs">Actions</p>
                    <p className="text-white font-medium">{automation.actions}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">Runs</p>
                    <p className="text-white font-medium">{automation.runs.toLocaleString()}</p>
                  </div>
                </div>
                <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {/* Create New Automation */}
          <button className="bg-slate-800/30 border-2 border-dashed border-slate-700 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 hover:border-purple-500/50 hover:bg-slate-800/50 transition-all group min-h-[200px]">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
              <Plus className="w-6 h-6 text-purple-400" />
            </div>
            <div className="text-center">
              <p className="text-white font-medium">Create Automation</p>
              <p className="text-slate-400 text-sm mt-1">Build a new workflow</p>
            </div>
          </button>
        </div>
      )}
    </div>
  );
};

export default Marketing;
