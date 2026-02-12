import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Eye,
  MousePointer,
  Clock,
  Globe,
  ArrowUpRight,
  Calendar,
  ChevronDown,
} from 'lucide-react';

const trafficSources = [
  { source: 'Organic Search', visitors: 45892, percentage: 35, color: 'from-purple-500 to-purple-600' },
  { source: 'Direct', visitors: 32451, percentage: 25, color: 'from-blue-500 to-blue-600' },
  { source: 'Social Media', visitors: 28934, percentage: 22, color: 'from-pink-500 to-pink-600' },
  { source: 'Paid Ads', visitors: 15234, percentage: 12, color: 'from-orange-500 to-orange-600' },
  { source: 'Referral', visitors: 7821, percentage: 6, color: 'from-green-500 to-green-600' },
];

const topPages = [
  { page: '/landing-page-a', views: 28934, bounceRate: 32, avgTime: '2:45' },
  { page: '/product-launch', views: 24521, bounceRate: 28, avgTime: '3:12' },
  { page: '/pricing', views: 18934, bounceRate: 45, avgTime: '1:58' },
  { page: '/webinar-signup', views: 15234, bounceRate: 22, avgTime: '4:21' },
  { page: '/free-trial', views: 12847, bounceRate: 35, avgTime: '2:33' },
  { page: '/case-studies', views: 9821, bounceRate: 38, avgTime: '3:45' },
];

const conversionData = [
  { stage: 'Visitors', count: 130332, percentage: 100 },
  { stage: 'Leads', count: 12847, percentage: 9.9 },
  { stage: 'Qualified', count: 4521, percentage: 3.5 },
  { stage: 'Proposals', count: 1892, percentage: 1.5 },
  { stage: 'Customers', count: 847, percentage: 0.65 },
];

const Analytics: React.FC = () => {
  const [dateRange, setDateRange] = React.useState('30d');

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white">Analytics</h1>
          <p className="text-slate-400 mt-1">Track your marketing performance and insights</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 border border-slate-700 text-slate-300 rounded-xl hover:bg-slate-700 transition-all">
            <Calendar className="w-5 h-5" />
            <span>Jan 1 - Jan 23, 2026</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          <div className="flex items-center bg-slate-800 rounded-xl p-1">
            {['7d', '30d', '90d', '1y'].map((range) => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  dateRange === range
                    ? 'bg-purple-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
        {[
          { label: 'Total Visitors', value: '130,332', change: '+23.5%', trend: 'up', icon: Eye },
          { label: 'Unique Visitors', value: '89,421', change: '+18.2%', trend: 'up', icon: Users },
          { label: 'Avg. Session', value: '3:24', change: '+12.1%', trend: 'up', icon: Clock },
          { label: 'Bounce Rate', value: '34.2%', change: '-5.3%', trend: 'up', icon: MousePointer },
        ].map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-xl bg-purple-500/10">
                  <Icon className="w-5 h-5 text-purple-400" />
                </div>
                <div
                  className={`flex items-center gap-1 text-sm ${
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
              <p className="text-slate-400 text-sm mb-1">{metric.label}</p>
              <p className="text-2xl font-bold text-white">{metric.value}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Traffic Over Time */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">Traffic Over Time</h2>
              <p className="text-slate-400 text-sm">Daily visitors trend</p>
            </div>
            <button className="text-purple-400 text-sm hover:text-purple-300 flex items-center gap-1">
              View Details
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="h-64 flex items-end justify-between gap-1 px-2">
            {Array.from({ length: 30 }, (_, i) => {
              const height = 30 + Math.random() * 70;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                  <div className="w-full relative">
                    <div
                      className="w-full bg-gradient-to-t from-purple-600 to-blue-500 rounded-t hover:from-purple-500 hover:to-blue-400 transition-all cursor-pointer"
                      style={{ height: `${height * 2.5}px` }}
                    />
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-700 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                      {Math.floor(height * 50)} visitors
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex justify-between mt-4 text-slate-500 text-xs">
            <span>Dec 24</span>
            <span>Jan 8</span>
            <span>Jan 23</span>
          </div>
        </div>

        {/* Traffic Sources */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">Traffic Sources</h2>
              <p className="text-slate-400 text-sm">Where your visitors come from</p>
            </div>
          </div>
          <div className="space-y-4">
            {trafficSources.map((source, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${source.color}`} />
                    <span className="text-white">{source.source}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-slate-400">{source.visitors.toLocaleString()}</span>
                    <span className="text-white font-medium w-12 text-right">{source.percentage}%</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${source.color} rounded-full transition-all duration-500`}
                    style={{ width: `${source.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Conversion Funnel & Top Pages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Conversion Funnel */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">Conversion Funnel</h2>
              <p className="text-slate-400 text-sm">Visitor to customer journey</p>
            </div>
          </div>
          <div className="space-y-4">
            {conversionData.map((stage, index) => (
              <div key={index} className="relative">
                <div
                  className="h-14 bg-gradient-to-r from-purple-600/30 to-blue-600/30 rounded-lg flex items-center justify-between px-4 border border-purple-500/20"
                  style={{ width: `${Math.max(stage.percentage * 1.5, 30)}%` }}
                >
                  <span className="text-white font-medium">{stage.stage}</span>
                </div>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-4">
                  <span className="text-white font-semibold">{stage.count.toLocaleString()}</span>
                  <span className="text-slate-400 text-sm w-16 text-right">{stage.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-slate-700">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Overall Conversion Rate</span>
              <span className="text-2xl font-bold text-green-400">0.65%</span>
            </div>
          </div>
        </div>

        {/* Top Pages */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">Top Pages</h2>
              <p className="text-slate-400 text-sm">Most visited pages</p>
            </div>
            <button className="text-purple-400 text-sm hover:text-purple-300 flex items-center gap-1">
              View All
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3 text-slate-400 text-sm font-medium">Page</th>
                  <th className="text-right py-3 text-slate-400 text-sm font-medium">Views</th>
                  <th className="text-right py-3 text-slate-400 text-sm font-medium">Bounce</th>
                  <th className="text-right py-3 text-slate-400 text-sm font-medium">Avg. Time</th>
                </tr>
              </thead>
              <tbody>
                {topPages.map((page, index) => (
                  <tr key={index} className="border-b border-slate-700/50">
                    <td className="py-3">
                      <span className="text-white font-medium">{page.page}</span>
                    </td>
                    <td className="py-3 text-right text-white">{page.views.toLocaleString()}</td>
                    <td className="py-3 text-right">
                      <span
                        className={
                          page.bounceRate > 40
                            ? 'text-red-400'
                            : page.bounceRate > 30
                            ? 'text-yellow-400'
                            : 'text-green-400'
                        }
                      >
                        {page.bounceRate}%
                      </span>
                    </td>
                    <td className="py-3 text-right text-slate-400">{page.avgTime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
