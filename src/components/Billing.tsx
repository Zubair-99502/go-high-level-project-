import React from 'react';
import {
  CreditCard,
  Check,
  Zap,
  Crown,
  Building,
  Download,
  ExternalLink,
  Plus,
  Edit,
  Trash2,
} from 'lucide-react';

const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 49,
    description: 'Perfect for small businesses getting started',
    features: [
      '1,000 contacts',
      '5 funnels',
      '10,000 emails/month',
      'Basic analytics',
      'Email support',
    ],
    icon: Zap,
    popular: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 99,
    description: 'For growing businesses that need more power',
    features: [
      '10,000 contacts',
      'Unlimited funnels',
      '50,000 emails/month',
      'Advanced analytics',
      'Priority support',
      'CRM pipeline',
      'Team collaboration',
    ],
    icon: Crown,
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 299,
    description: 'For large teams with advanced needs',
    features: [
      'Unlimited contacts',
      'Unlimited funnels',
      'Unlimited emails',
      'Custom analytics',
      'Dedicated support',
      'Advanced CRM',
      'White-label options',
      'API access',
      'Custom integrations',
    ],
    icon: Building,
    popular: false,
  },
];

const invoices = [
  { id: 1, date: 'Jan 23, 2026', amount: 99, status: 'Paid', plan: 'Pro Plan' },
  { id: 2, date: 'Dec 23, 2025', amount: 99, status: 'Paid', plan: 'Pro Plan' },
  { id: 3, date: 'Nov 23, 2025', amount: 99, status: 'Paid', plan: 'Pro Plan' },
  { id: 4, date: 'Oct 23, 2025', amount: 99, status: 'Paid', plan: 'Pro Plan' },
  { id: 5, date: 'Sep 23, 2025', amount: 49, status: 'Paid', plan: 'Starter Plan' },
  { id: 6, date: 'Aug 23, 2025', amount: 49, status: 'Paid', plan: 'Starter Plan' },
];

const Billing: React.FC = () => {
  const [currentPlan] = React.useState('pro');
  const [billingCycle, setBillingCycle] = React.useState<'monthly' | 'yearly'>('monthly');

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-white">Billing</h1>
        <p className="text-slate-400 mt-1">Manage your subscription and payment methods</p>
      </div>

      {/* Current Plan */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 mb-8">
        <h2 className="text-xl font-semibold text-white mb-6">Current Plan</h2>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between p-6 bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-xl">
          <div className="flex items-center gap-4 mb-4 lg:mb-0">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <Crown className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl font-bold text-white">Pro Plan</span>
                <span className="px-2 py-0.5 bg-purple-500/30 text-purple-300 text-xs rounded-full">
                  Active
                </span>
              </div>
              <p className="text-slate-400">$99/month • Billed monthly</p>
              <p className="text-slate-500 text-sm mt-1">Next billing date: Feb 23, 2026</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2.5 bg-slate-700 text-white rounded-xl font-medium hover:bg-slate-600 transition-all">
              Cancel Plan
            </button>
            <button className="px-4 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-medium hover:from-purple-700 hover:to-blue-700 transition-all">
              Upgrade Plan
            </button>
          </div>
        </div>
      </div>

      {/* Plans */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white mb-4 lg:mb-0">Available Plans</h2>
          <div className="flex items-center bg-slate-700 rounded-xl p-1">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-purple-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                billingCycle === 'yearly'
                  ? 'bg-purple-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Yearly (Save 20%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const price = billingCycle === 'yearly' ? Math.floor(plan.price * 0.8) : plan.price;
            const isCurrentPlan = plan.id === currentPlan;

            return (
              <div
                key={plan.id}
                className={`relative p-6 rounded-2xl border transition-all ${
                  plan.popular
                    ? 'bg-gradient-to-b from-purple-600/10 to-blue-600/10 border-purple-500/50'
                    : 'bg-slate-700/30 border-slate-700 hover:border-slate-600'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xs font-medium rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      plan.popular
                        ? 'bg-gradient-to-br from-purple-500 to-blue-500'
                        : 'bg-slate-600'
                    }`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg">{plan.name}</h3>
                    <p className="text-slate-400 text-sm">{plan.description}</p>
                  </div>
                </div>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-white">${price}</span>
                  <span className="text-slate-400">/month</span>
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-slate-300">
                      <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-xl font-medium transition-all ${
                    isCurrentPlan
                      ? 'bg-slate-600 text-slate-400 cursor-not-allowed'
                      : plan.popular
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700'
                      : 'bg-slate-600 text-white hover:bg-slate-500'
                  }`}
                  disabled={isCurrentPlan}
                >
                  {isCurrentPlan ? 'Current Plan' : 'Select Plan'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Payment Method */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Payment Methods</h2>
          <button className="flex items-center gap-2 text-purple-400 hover:text-purple-300 text-sm font-medium">
            <Plus className="w-4 h-4" />
            Add New
          </button>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl border border-slate-600">
            <div className="flex items-center gap-4">
              <div className="w-14 h-9 bg-gradient-to-r from-blue-600 to-blue-800 rounded flex items-center justify-center text-white text-xs font-bold">
                VISA
              </div>
              <div>
                <p className="text-white font-medium">Visa ending in 4242</p>
                <p className="text-slate-400 text-sm">Expires 12/2027</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 bg-green-500/20 text-green-400 text-xs rounded-full font-medium">
                Default
              </span>
              <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-600 rounded-lg transition-colors">
                <Edit className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl">
            <div className="flex items-center gap-4">
              <div className="w-14 h-9 bg-gradient-to-r from-red-600 to-orange-600 rounded flex items-center justify-center text-white text-xs font-bold">
                MC
              </div>
              <div>
                <p className="text-white font-medium">Mastercard ending in 8888</p>
                <p className="text-slate-400 text-sm">Expires 08/2026</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-600 rounded-lg transition-colors">
                <Edit className="w-4 h-4" />
              </button>
              <button className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Billing History */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
        <h2 className="text-xl font-semibold text-white mb-6">Billing History</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4 text-slate-400 text-sm font-medium">Date</th>
                <th className="text-left py-3 px-4 text-slate-400 text-sm font-medium">Description</th>
                <th className="text-left py-3 px-4 text-slate-400 text-sm font-medium">Amount</th>
                <th className="text-left py-3 px-4 text-slate-400 text-sm font-medium">Status</th>
                <th className="text-left py-3 px-4 text-slate-400 text-sm font-medium">Invoice</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr
                  key={invoice.id}
                  className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors"
                >
                  <td className="py-4 px-4 text-white">{invoice.date}</td>
                  <td className="py-4 px-4 text-white">{invoice.plan}</td>
                  <td className="py-4 px-4 text-white font-medium">${invoice.amount}.00</td>
                  <td className="py-4 px-4">
                    <span className="px-2.5 py-1 bg-green-500/20 text-green-400 text-xs rounded-full font-medium">
                      {invoice.status}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <button className="flex items-center gap-1 text-purple-400 hover:text-purple-300 text-sm">
                      <Download className="w-4 h-4" />
                      Download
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

export default Billing;
