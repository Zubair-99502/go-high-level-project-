import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Mail,
  MousePointer,
  Eye,
  ShoppingCart,
  Target,
  Zap,
  ArrowUpRight,
  MoreHorizontal,
  Bell,
  Search,
  Plus,
} from 'lucide-react';

const metrics = [
  {
    id: 1,
    title: 'Total Leads',
    value: '12,847',
    change: '+23.5%',
    trend: 'up',
    icon: Users,
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-500/10',
  },
  {
    id: 2,
    title: 'Revenue',
    value: '$284,392',
    change: '+18.2%',
    trend: 'up',
    icon: DollarSign,
    color: 'from-green-500 to-emerald-600',
    bgColor: 'bg-green-500/10',
  },
  {
    id: 3,
    title: 'Conversion Rate',
    value: '4.28%',
    change: '+2.1%',
    trend: 'up',
    icon: Target,
    color: 'from-blue-500 to-cyan-600',
    bgColor: 'bg-blue-500/10',
  },
  {
    id: 4,
    title: 'Email Opens',
    value: '68.4%',
    change: '-1.3%',
    trend: 'down',
    icon: Mail,
    color: 'from-orange-500 to-amber-600',
    bgColor: 'bg-orange-500/10',
  },
  {
    id: 5,
    title: 'Click Rate',
    value: '12.8%',
    change: '+5.7%',
    trend: 'up',
    icon: MousePointer,
    color: 'from-pink-500 to-rose-600',
    bgColor: 'bg-pink-500/10',
  },
  {
    id: 6,
    title: 'Page Views',
    value: '892,341',
    change: '+31.2%',
    trend: 'up',
    icon: Eye,
    color: 'from-indigo-500 to-violet-600',
    bgColor: 'bg-indigo-500/10',
  },
  {
    id: 7,
    title: 'Sales',
    value: '2,847',
    change: '+12.4%',
    trend: 'up',
    icon: ShoppingCart,
    color: 'from-teal-500 to-cyan-600',
    bgColor: 'bg-teal-500/10',
  },
  {
    id: 8,
    title: 'Active Funnels',
    value: '24',
    change: '+3',
    trend: 'up',
    icon: Zap,
    color: 'from-yellow-500 to-orange-600',
    bgColor: 'bg-yellow-500/10',
  },
];

const recentActivity = [
  { id: 1, type: 'lead', message: 'New lead captured from Landing Page A', time: '2 min ago', icon: Users },
  { id: 2, type: 'sale', message: 'New sale: Premium Plan ($299)', time: '15 min ago', icon: DollarSign },
  { id: 3, type: 'email', message: 'Email campaign "Summer Sale" sent', time: '1 hour ago', icon: Mail },
  { id: 4, type: 'funnel', message: 'Funnel "Product Launch" went live', time: '2 hours ago', icon: Zap },
  { id: 5, type: 'lead', message: '50 new leads from Facebook Ads', time: '3 hours ago', icon: Users },
];

const topFunnels = [
  { id: 1, name: 'Product Launch Funnel', leads: 2847, conversion: 4.2, revenue: 84392 },
  { id: 2, name: 'Webinar Registration', leads: 1923, conversion: 6.8, revenue: 52841 },
  { id: 3, name: 'Free Trial Signup', leads: 3421, conversion: 3.1, revenue: 41293 },
  { id: 4, name: 'E-book Download', leads: 4102, conversion: 2.4, revenue: 28471 },
  { id: 5, name: 'Consultation Booking', leads: 892, conversion: 8.9, revenue: 67284 },
];

const Dashboard: React.FC = () => {
  const [searchQuery, setSearchQuery] = React.useState('');

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-slate-400 mt-1">Welcome back, John! Here's what's happening.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64 pl-10 pr-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
            />
          </div>
          <button className="p-2.5 bg-slate-800 border border-slate-700 rounded-xl text-slate-400 hover:text-white hover:border-slate-600 transition-all relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-medium hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg shadow-purple-500/25">
            <Plus className="w-5 h-5" />
            <span>Create</span>
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.id}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-5 hover:border-purple-500/30 transition-all duration-300 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl ${metric.bgColor}`}>
                  <Icon className={`w-6 h-6 bg-gradient-to-r ${metric.color} bg-clip-text text-transparent`} style={{ color: metric.color.includes('purple') ? '#a855f7' : metric.color.includes('green') ? '#22c55e' : metric.color.includes('blue') ? '#3b82f6' : metric.color.includes('orange') ? '#f97316' : metric.color.includes('pink') ? '#ec4899' : metric.color.includes('indigo') ? '#6366f1' : metric.color.includes('teal') ? '#14b8a6' : '#eab308' }} />
                </div>
                <button className="p-1.5 text-slate-500 hover:text-white hover:bg-slate-700 rounded-lg opacity-0 group-hover:opacity-100 transition-all">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
              <h3 className="text-slate-400 text-sm font-medium mb-1">{metric.title}</h3>
              <div className="flex items-end justify-between">
                <p className="text-2xl font-bold text-white">{metric.value}</p>
                <div
                  className={`flex items-center gap-1 text-sm font-medium ${
                    metric.trend === 'up' ? 'text-green-400' : 'text-red-400'
                  }`}
                >
                  {metric.trend === 'up' ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  <span>{metric.change}</span>
                </div>
              </div>
              {/* Mini Chart Placeholder */}
              <div className="mt-4 h-12 flex items-end gap-1">
                {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((height, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t bg-gradient-to-t ${metric.color} opacity-60 group-hover:opacity-100 transition-opacity`}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts and Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">Revenue Overview</h2>
              <p className="text-slate-400 text-sm">Monthly revenue performance</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 text-sm bg-purple-600/20 text-purple-400 rounded-lg border border-purple-500/30">
                Monthly
              </button>
              <button className="px-3 py-1.5 text-sm text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                Weekly
              </button>
              <button className="px-3 py-1.5 text-sm text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                Daily
              </button>
            </div>
          </div>
          {/* Chart Visualization */}
          <div className="h-64 flex items-end justify-between gap-2 px-4">
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(
              (month, i) => {
                const heights = [45, 62, 55, 78, 68, 85, 72, 90, 82, 95, 88, 92];
                return (
                  <div key={month} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full relative group cursor-pointer">
                      <div
                        className="w-full bg-gradient-to-t from-purple-600 to-blue-500 rounded-t-lg hover:from-purple-500 hover:to-blue-400 transition-all"
                        style={{ height: `${heights[i] * 2.5}px` }}
                      />
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-700 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        ${(heights[i] * 320).toLocaleString()}
                      </div>
                    </div>
                    <span className="text-slate-500 text-xs">{month}</span>
                  </div>
                );
              }
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-white">Recent Activity</h2>
            <button className="text-purple-400 text-sm hover:text-purple-300 transition-colors">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity) => {
              const Icon = activity.icon;
              return (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-700/50 transition-colors cursor-pointer"
                >
                  <div
                    className={`p-2 rounded-lg ${
                      activity.type === 'lead'
                        ? 'bg-purple-500/20 text-purple-400'
                        : activity.type === 'sale'
                        ? 'bg-green-500/20 text-green-400'
                        : activity.type === 'email'
                        ? 'bg-blue-500/20 text-blue-400'
                        : 'bg-orange-500/20 text-orange-400'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm">{activity.message}</p>
                    <p className="text-slate-500 text-xs mt-1">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top Funnels Table */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-white">Top Performing Funnels</h2>
            <p className="text-slate-400 text-sm">Your best converting funnels this month</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 text-purple-400 hover:text-purple-300 hover:bg-purple-500/10 rounded-lg transition-all">
            <span className="text-sm font-medium">View All Funnels</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4 text-slate-400 text-sm font-medium">Funnel Name</th>
                <th className="text-left py-3 px-4 text-slate-400 text-sm font-medium">Leads</th>
                <th className="text-left py-3 px-4 text-slate-400 text-sm font-medium">Conversion</th>
                <th className="text-left py-3 px-4 text-slate-400 text-sm font-medium">Revenue</th>
                <th className="text-left py-3 px-4 text-slate-400 text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {topFunnels.map((funnel) => (
                <tr
                  key={funnel.id}
                  className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center">
                        <Zap className="w-5 h-5 text-purple-400" />
                      </div>
                      <span className="text-white font-medium">{funnel.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-white">{funnel.leads.toLocaleString()}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                          style={{ width: `${funnel.conversion * 10}%` }}
                        />
                      </div>
                      <span className="text-white">{funnel.conversion}%</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-green-400 font-medium">
                    ${funnel.revenue.toLocaleString()}
                  </td>
                  <td className="py-4 px-4">
                    <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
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

export default Dashboard;
