import React from 'react';
import {
  Search,
  Book,
  MessageCircle,
  Video,
  FileText,
  ChevronRight,
  ExternalLink,
  Mail,
  Phone,
  Clock,
  HelpCircle,
  Zap,
  Users,
  CreditCard,
  Settings,
  BarChart3,
} from 'lucide-react';

const categories = [
  { id: 1, name: 'Getting Started', icon: Zap, articles: 12, color: 'from-purple-500 to-blue-500' },
  { id: 2, name: 'Funnels & Pages', icon: FileText, articles: 24, color: 'from-pink-500 to-rose-500' },
  { id: 3, name: 'Email Marketing', icon: Mail, articles: 18, color: 'from-blue-500 to-cyan-500' },
  { id: 4, name: 'CRM & Contacts', icon: Users, articles: 15, color: 'from-green-500 to-emerald-500' },
  { id: 5, name: 'Analytics', icon: BarChart3, articles: 10, color: 'from-orange-500 to-amber-500' },
  { id: 6, name: 'Billing & Account', icon: CreditCard, articles: 8, color: 'from-indigo-500 to-violet-500' },
];

const popularArticles = [
  { id: 1, title: 'How to create your first funnel', category: 'Getting Started', views: 12847 },
  { id: 2, title: 'Setting up email automation', category: 'Email Marketing', views: 9823 },
  { id: 3, title: 'Importing contacts to CRM', category: 'CRM & Contacts', views: 8421 },
  { id: 4, title: 'Understanding analytics dashboard', category: 'Analytics', views: 7234 },
  { id: 5, title: 'Connecting payment integrations', category: 'Billing & Account', views: 6892 },
  { id: 6, title: 'Creating landing page templates', category: 'Funnels & Pages', views: 5421 },
];

const faqs = [
  {
    id: 1,
    question: 'How do I upgrade my plan?',
    answer: 'You can upgrade your plan by going to Settings > Billing and selecting a new plan. Changes take effect immediately.',
  },
  {
    id: 2,
    question: 'Can I export my contacts?',
    answer: 'Yes! Go to CRM > Contacts, select the contacts you want to export, and click the Export button to download as CSV.',
  },
  {
    id: 3,
    question: 'How do I connect my domain?',
    answer: 'Navigate to Settings > Domains, click Add Domain, and follow the DNS configuration instructions provided.',
  },
  {
    id: 4,
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, Mastercard, American Express) and PayPal for subscription payments.',
  },
];

const HelpCenter: React.FC = () => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [expandedFaq, setExpandedFaq] = React.useState<number | null>(null);

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4">How can we help you?</h1>
        <p className="text-slate-400 text-lg mb-8">
          Search our knowledge base or browse categories below
        </p>
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" />
          <input
            type="text"
            placeholder="Search for articles, tutorials, and more..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-14 pr-6 py-4 bg-slate-800 border border-slate-700 rounded-2xl text-white text-lg placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
          />
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        <button className="flex items-center gap-4 p-5 bg-slate-800/50 border border-slate-700/50 rounded-2xl hover:border-purple-500/30 transition-all group">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
            <Book className="w-6 h-6 text-purple-400" />
          </div>
          <div className="text-left">
            <p className="text-white font-semibold">Documentation</p>
            <p className="text-slate-400 text-sm">Browse our guides</p>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-500 ml-auto group-hover:text-purple-400 transition-colors" />
        </button>
        <button className="flex items-center gap-4 p-5 bg-slate-800/50 border border-slate-700/50 rounded-2xl hover:border-purple-500/30 transition-all group">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
            <Video className="w-6 h-6 text-blue-400" />
          </div>
          <div className="text-left">
            <p className="text-white font-semibold">Video Tutorials</p>
            <p className="text-slate-400 text-sm">Watch and learn</p>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-500 ml-auto group-hover:text-blue-400 transition-colors" />
        </button>
        <button className="flex items-center gap-4 p-5 bg-slate-800/50 border border-slate-700/50 rounded-2xl hover:border-purple-500/30 transition-all group">
          <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
            <MessageCircle className="w-6 h-6 text-green-400" />
          </div>
          <div className="text-left">
            <p className="text-white font-semibold">Live Chat</p>
            <p className="text-slate-400 text-sm">Talk to support</p>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-500 ml-auto group-hover:text-green-400 transition-colors" />
        </button>
      </div>

      {/* Categories */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-white mb-6">Browse by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                className="flex items-center gap-4 p-5 bg-slate-800/50 border border-slate-700/50 rounded-2xl hover:border-purple-500/30 transition-all group text-left"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-semibold">{category.name}</p>
                  <p className="text-slate-400 text-sm">{category.articles} articles</p>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-purple-400 transition-colors" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Popular Articles & FAQs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Popular Articles */}
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-white mb-6">Popular Articles</h2>
          <div className="space-y-4">
            {popularArticles.map((article) => (
              <button
                key={article.id}
                className="w-full flex items-center justify-between p-4 bg-slate-700/30 rounded-xl hover:bg-slate-700/50 transition-colors group text-left"
              >
                <div>
                  <p className="text-white font-medium group-hover:text-purple-400 transition-colors">
                    {article.title}
                  </p>
                  <p className="text-slate-500 text-sm">{article.category}</p>
                </div>
                <div className="flex items-center gap-2 text-slate-500 text-sm">
                  <span>{article.views.toLocaleString()} views</span>
                  <ExternalLink className="w-4 h-4" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-white mb-6">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="bg-slate-700/30 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between p-4 text-left"
                >
                  <span className="text-white font-medium">{faq.question}</span>
                  <ChevronRight
                    className={`w-5 h-5 text-slate-400 transition-transform ${
                      expandedFaq === faq.id ? 'rotate-90' : ''
                    }`}
                  />
                </button>
                {expandedFaq === faq.id && (
                  <div className="px-4 pb-4">
                    <p className="text-slate-400">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Support */}
      <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-2xl p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Still need help?</h2>
          <p className="text-slate-400">Our support team is here to assist you</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-slate-800/50 rounded-xl">
            <div className="w-14 h-14 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-7 h-7 text-purple-400" />
            </div>
            <h3 className="text-white font-semibold mb-2">Live Chat</h3>
            <p className="text-slate-400 text-sm mb-4">Chat with our support team in real-time</p>
            <button className="px-4 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors">
              Start Chat
            </button>
          </div>
          <div className="text-center p-6 bg-slate-800/50 rounded-xl">
            <div className="w-14 h-14 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-4">
              <Mail className="w-7 h-7 text-blue-400" />
            </div>
            <h3 className="text-white font-semibold mb-2">Email Support</h3>
            <p className="text-slate-400 text-sm mb-4">Send us an email and we'll respond within 24h</p>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Send Email
            </button>
          </div>
          <div className="text-center p-6 bg-slate-800/50 rounded-xl">
            <div className="w-14 h-14 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
              <Phone className="w-7 h-7 text-green-400" />
            </div>
            <h3 className="text-white font-semibold mb-2">Phone Support</h3>
            <p className="text-slate-400 text-sm mb-4">Available Mon-Fri, 9am-6pm EST</p>
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors">
              Call Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
