import React from 'react';
import {
  Plus,
  Search,
  Mail,
  Send,
  Clock,
  CheckCircle,
  XCircle,
  MoreHorizontal,
  Eye,
  Copy,
  Trash2,
  Edit,
  TrendingUp,
  Users,
  MousePointer,
  BarChart3,
  Play,
  Pause,
  Filter,
} from 'lucide-react';

const campaigns = [
  {
    id: 1,
    name: 'Summer Sale Announcement',
    subject: '🔥 50% OFF Everything - Summer Sale Starts Now!',
    status: 'sent',
    sent: 45892,
    opened: 31245,
    clicked: 8742,
    openRate: 68.1,
    clickRate: 19.0,
    sentDate: 'Jan 20, 2026',
  },
  {
    id: 2,
    name: 'Weekly Newsletter #47',
    subject: 'This Week in Marketing: AI Tools & Trends',
    status: 'sent',
    sent: 38421,
    opened: 24892,
    clicked: 5621,
    openRate: 64.8,
    clickRate: 14.6,
    sentDate: 'Jan 18, 2026',
  },
  {
    id: 3,
    name: 'Product Launch Teaser',
    subject: 'Something BIG is coming... 👀',
    status: 'scheduled',
    sent: 0,
    opened: 0,
    clicked: 0,
    openRate: 0,
    clickRate: 0,
    scheduledDate: 'Jan 25, 2026',
  },
  {
    id: 4,
    name: 'Abandoned Cart Recovery',
    subject: "You left something behind! Here's 10% off",
    status: 'active',
    sent: 12847,
    opened: 9234,
    clicked: 3421,
    openRate: 71.9,
    clickRate: 26.6,
    sentDate: 'Automated',
  },
  {
    id: 5,
    name: 'Welcome Series - Day 1',
    subject: 'Welcome to FlowHub! Let\'s get started',
    status: 'active',
    sent: 28934,
    opened: 23421,
    clicked: 12847,
    openRate: 81.0,
    clickRate: 44.4,
    sentDate: 'Automated',
  },
  {
    id: 6,
    name: 'Re-engagement Campaign',
    subject: 'We miss you! Come back for 20% off',
    status: 'paused',
    sent: 8421,
    opened: 3892,
    clicked: 892,
    openRate: 46.2,
    clickRate: 10.6,
    sentDate: 'Jan 10, 2026',
  },
  {
    id: 7,
    name: 'Black Friday Preview',
    subject: 'VIP Early Access: Black Friday Deals Inside',
    status: 'draft',
    sent: 0,
    opened: 0,
    clicked: 0,
    openRate: 0,
    clickRate: 0,
    sentDate: '-',
  },
  {
    id: 8,
    name: 'Customer Feedback Request',
    subject: 'Quick question - we value your opinion',
    status: 'sent',
    sent: 15234,
    opened: 9847,
    clicked: 2341,
    openRate: 64.6,
    clickRate: 15.4,
    sentDate: 'Jan 15, 2026',
  },
  {
    id: 9,
    name: 'New Feature Announcement',
    subject: 'Introducing AI-Powered Analytics 🚀',
    status: 'sent',
    sent: 42891,
    opened: 31234,
    clicked: 11234,
    openRate: 72.8,
    clickRate: 26.2,
    sentDate: 'Jan 12, 2026',
  },
  {
    id: 10,
    name: 'Holiday Greetings',
    subject: 'Happy Holidays from the FlowHub Team!',
    status: 'sent',
    sent: 51234,
    opened: 38421,
    clicked: 8921,
    openRate: 75.0,
    clickRate: 17.4,
    sentDate: 'Dec 25, 2025',
  },
  {
    id: 11,
    name: 'Webinar Invitation',
    subject: 'You\'re Invited: Master Marketing Automation',
    status: 'scheduled',
    sent: 0,
    opened: 0,
    clicked: 0,
    openRate: 0,
    clickRate: 0,
    scheduledDate: 'Jan 28, 2026',
  },
  {
    id: 12,
    name: 'Case Study: Success Story',
    subject: 'How Company X 10x\'d Their Revenue',
    status: 'draft',
    sent: 0,
    opened: 0,
    clicked: 0,
    openRate: 0,
    clickRate: 0,
    sentDate: '-',
  },
];

const emailStats = [
  { label: 'Total Subscribers', value: '124,847', change: '+2,341', trend: 'up', icon: Users },
  { label: 'Emails Sent', value: '892,341', change: '+45,892', trend: 'up', icon: Send },
  { label: 'Avg. Open Rate', value: '68.4%', change: '+2.1%', trend: 'up', icon: Mail },
  { label: 'Avg. Click Rate', value: '21.3%', change: '+3.2%', trend: 'up', icon: MousePointer },
];

const EmailMarketing: React.FC = () => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState('all');

  const filteredCampaigns = campaigns.filter(
    (campaign) =>
      (statusFilter === 'all' || campaign.status === statusFilter) &&
      campaign.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'sent':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 bg-green-500/20 text-green-400 rounded-lg text-xs font-medium">
            <CheckCircle className="w-3.5 h-3.5" />
            Sent
          </span>
        );
      case 'scheduled':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-500/20 text-blue-400 rounded-lg text-xs font-medium">
            <Clock className="w-3.5 h-3.5" />
            Scheduled
          </span>
        );
      case 'active':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 bg-purple-500/20 text-purple-400 rounded-lg text-xs font-medium">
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
      case 'draft':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-500/20 text-slate-400 rounded-lg text-xs font-medium">
            <Edit className="w-3.5 h-3.5" />
            Draft
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white">Email Marketing</h1>
          <p className="text-slate-400 mt-1">Create, send, and track your email campaigns</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-medium hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg shadow-purple-500/25">
          <Plus className="w-5 h-5" />
          <span>Create Campaign</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
        {emailStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-xl bg-purple-500/10">
                  <Icon className="w-5 h-5 text-purple-400" />
                </div>
                <div className="flex items-center gap-1 text-green-400 text-sm">
                  <TrendingUp className="w-4 h-4" />
                  <span>{stat.change}</span>
                </div>
              </div>
              <p className="text-slate-400 text-sm mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search campaigns..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-slate-400" />
          {['all', 'active', 'sent', 'scheduled', 'draft', 'paused'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 text-sm rounded-lg transition-all capitalize ${
                statusFilter === status
                  ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Campaigns Table */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-4 px-6 text-slate-400 text-sm font-medium">Campaign</th>
                <th className="text-left py-4 px-6 text-slate-400 text-sm font-medium">Status</th>
                <th className="text-left py-4 px-6 text-slate-400 text-sm font-medium">Sent</th>
                <th className="text-left py-4 px-6 text-slate-400 text-sm font-medium">Open Rate</th>
                <th className="text-left py-4 px-6 text-slate-400 text-sm font-medium">Click Rate</th>
                <th className="text-left py-4 px-6 text-slate-400 text-sm font-medium">Date</th>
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
                      <p className="text-slate-400 text-sm truncate max-w-xs">{campaign.subject}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6">{getStatusBadge(campaign.status)}</td>
                  <td className="py-4 px-6 text-white">
                    {campaign.sent > 0 ? campaign.sent.toLocaleString() : '-'}
                  </td>
                  <td className="py-4 px-6">
                    {campaign.openRate > 0 ? (
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-slate-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                            style={{ width: `${campaign.openRate}%` }}
                          />
                        </div>
                        <span className="text-white">{campaign.openRate}%</span>
                      </div>
                    ) : (
                      <span className="text-slate-500">-</span>
                    )}
                  </td>
                  <td className="py-4 px-6">
                    {campaign.clickRate > 0 ? (
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-slate-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"
                            style={{ width: `${campaign.clickRate * 2}%` }}
                          />
                        </div>
                        <span className="text-white">{campaign.clickRate}%</span>
                      </div>
                    ) : (
                      <span className="text-slate-500">-</span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-slate-400 text-sm">
                    {campaign.scheduledDate || campaign.sentDate}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-1">
                      <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                        <BarChart3 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                        <Copy className="w-4 h-4" />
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
    </div>
  );
};

export default EmailMarketing;
