import React from 'react';
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Phone,
  Mail,
  Calendar,
  DollarSign,
  User,
  Building,
  Clock,
  ChevronDown,
} from 'lucide-react';

interface Lead {
  id: number;
  name: string;
  company: string;
  email: string;
  value: number;
  avatar: string;
  lastContact: string;
  tags: string[];
}

interface Stage {
  id: string;
  name: string;
  color: string;
  leads: Lead[];
}

const initialStages: Stage[] = [
  {
    id: 'new',
    name: 'New Leads',
    color: 'from-blue-500 to-cyan-500',
    leads: [
      { id: 1, name: 'Sarah Johnson', company: 'TechCorp Inc', email: 'sarah@techcorp.com', value: 15000, avatar: 'SJ', lastContact: '2 hours ago', tags: ['Hot', 'Enterprise'] },
      { id: 2, name: 'Michael Chen', company: 'StartupXYZ', email: 'michael@startupxyz.com', value: 8500, avatar: 'MC', lastContact: '1 day ago', tags: ['Startup'] },
      { id: 3, name: 'Emily Davis', company: 'Digital Agency', email: 'emily@digitalagency.com', value: 12000, avatar: 'ED', lastContact: '3 hours ago', tags: ['Agency'] },
      { id: 4, name: 'James Wilson', company: 'E-commerce Plus', email: 'james@ecomplus.com', value: 25000, avatar: 'JW', lastContact: '5 hours ago', tags: ['Hot', 'E-commerce'] },
    ],
  },
  {
    id: 'contacted',
    name: 'Contacted',
    color: 'from-purple-500 to-pink-500',
    leads: [
      { id: 5, name: 'Lisa Anderson', company: 'Marketing Pro', email: 'lisa@marketingpro.com', value: 18000, avatar: 'LA', lastContact: '1 hour ago', tags: ['Marketing'] },
      { id: 6, name: 'Robert Brown', company: 'SaaS Solutions', email: 'robert@saas.com', value: 32000, avatar: 'RB', lastContact: '4 hours ago', tags: ['Hot', 'SaaS'] },
      { id: 7, name: 'Amanda White', company: 'Retail Giant', email: 'amanda@retailgiant.com', value: 45000, avatar: 'AW', lastContact: '2 days ago', tags: ['Enterprise', 'Retail'] },
    ],
  },
  {
    id: 'qualified',
    name: 'Qualified',
    color: 'from-orange-500 to-amber-500',
    leads: [
      { id: 8, name: 'David Miller', company: 'Finance Hub', email: 'david@financehub.com', value: 55000, avatar: 'DM', lastContact: '30 min ago', tags: ['Hot', 'Finance'] },
      { id: 9, name: 'Jennifer Taylor', company: 'Health Tech', email: 'jennifer@healthtech.com', value: 28000, avatar: 'JT', lastContact: '6 hours ago', tags: ['Healthcare'] },
      { id: 10, name: 'Chris Martinez', company: 'EdTech Pro', email: 'chris@edtech.com', value: 19000, avatar: 'CM', lastContact: '1 day ago', tags: ['Education'] },
      { id: 11, name: 'Nicole Lee', company: 'Travel Plus', email: 'nicole@travelplus.com', value: 22000, avatar: 'NL', lastContact: '3 days ago', tags: ['Travel'] },
      { id: 12, name: 'Kevin Garcia', company: 'Food Delivery', email: 'kevin@fooddelivery.com', value: 35000, avatar: 'KG', lastContact: '2 hours ago', tags: ['Hot'] },
    ],
  },
  {
    id: 'proposal',
    name: 'Proposal Sent',
    color: 'from-green-500 to-emerald-500',
    leads: [
      { id: 13, name: 'Rachel Green', company: 'Fashion Forward', email: 'rachel@fashionforward.com', value: 42000, avatar: 'RG', lastContact: '1 hour ago', tags: ['Fashion', 'Hot'] },
      { id: 14, name: 'Tom Harris', company: 'Auto Parts Co', email: 'tom@autoparts.com', value: 38000, avatar: 'TH', lastContact: '5 hours ago', tags: ['Automotive'] },
      { id: 15, name: 'Sophia Clark', company: 'Beauty Brand', email: 'sophia@beautybrand.com', value: 29000, avatar: 'SC', lastContact: '2 days ago', tags: ['Beauty'] },
    ],
  },
  {
    id: 'won',
    name: 'Won',
    color: 'from-teal-500 to-cyan-500',
    leads: [
      { id: 16, name: 'Daniel Kim', company: 'Tech Innovators', email: 'daniel@techinnovators.com', value: 65000, avatar: 'DK', lastContact: 'Today', tags: ['Enterprise', 'Tech'] },
      { id: 17, name: 'Emma Watson', company: 'Media Group', email: 'emma@mediagroup.com', value: 48000, avatar: 'EW', lastContact: 'Yesterday', tags: ['Media'] },
      { id: 18, name: 'Alex Turner', company: 'Sports Inc', email: 'alex@sportsinc.com', value: 52000, avatar: 'AT', lastContact: '3 days ago', tags: ['Sports'] },
      { id: 19, name: 'Olivia Moore', company: 'Real Estate Pro', email: 'olivia@realestate.com', value: 75000, avatar: 'OM', lastContact: '1 week ago', tags: ['Real Estate', 'Hot'] },
    ],
  },
];

const CRMPipeline: React.FC = () => {
  const [stages, setStages] = React.useState<Stage[]>(initialStages);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [draggedLead, setDraggedLead] = React.useState<{ lead: Lead; fromStage: string } | null>(null);
  const [selectedLead, setSelectedLead] = React.useState<Lead | null>(null);

  const handleDragStart = (lead: Lead, stageId: string) => {
    setDraggedLead({ lead, fromStage: stageId });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (toStageId: string) => {
    if (!draggedLead) return;

    const { lead, fromStage } = draggedLead;
    if (fromStage === toStageId) {
      setDraggedLead(null);
      return;
    }

    setStages((prevStages) =>
      prevStages.map((stage) => {
        if (stage.id === fromStage) {
          return { ...stage, leads: stage.leads.filter((l) => l.id !== lead.id) };
        }
        if (stage.id === toStageId) {
          return { ...stage, leads: [...stage.leads, lead] };
        }
        return stage;
      })
    );
    setDraggedLead(null);
  };

  const getTotalValue = (leads: Lead[]) => {
    return leads.reduce((sum, lead) => sum + lead.value, 0);
  };

  const getTagColor = (tag: string) => {
    switch (tag.toLowerCase()) {
      case 'hot':
        return 'bg-red-500/20 text-red-400';
      case 'enterprise':
        return 'bg-purple-500/20 text-purple-400';
      case 'startup':
        return 'bg-blue-500/20 text-blue-400';
      case 'agency':
        return 'bg-orange-500/20 text-orange-400';
      default:
        return 'bg-slate-500/20 text-slate-400';
    }
  };

  return (
    <div className="p-6 lg:p-8 h-full flex flex-col">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white">CRM Pipeline</h1>
          <p className="text-slate-400 mt-1">Manage and track your leads through the sales process</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search leads..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64 pl-10 pr-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 border border-slate-700 text-slate-300 rounded-xl hover:bg-slate-700 transition-all">
            <Filter className="w-5 h-5" />
            <span>Filter</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-medium hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg shadow-purple-500/25">
            <Plus className="w-5 h-5" />
            <span>Add Lead</span>
          </button>
        </div>
      </div>

      {/* Pipeline Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        {stages.map((stage) => (
          <div
            key={stage.id}
            className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${stage.color}`} />
              <span className="text-slate-400 text-sm">{stage.name}</span>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-2xl font-bold text-white">{stage.leads.length}</span>
              <span className="text-green-400 text-sm font-medium">
                ${getTotalValue(stage.leads).toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-4 min-w-max h-full">
          {stages.map((stage) => (
            <div
              key={stage.id}
              className="w-80 flex-shrink-0 flex flex-col bg-slate-800/30 rounded-2xl"
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(stage.id)}
            >
              {/* Stage Header */}
              <div className="p-4 border-b border-slate-700/50">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${stage.color}`} />
                    <h3 className="text-white font-semibold">{stage.name}</h3>
                    <span className="px-2 py-0.5 bg-slate-700 text-slate-300 text-xs rounded-full">
                      {stage.leads.length}
                    </span>
                  </div>
                  <button className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-green-400 text-sm font-medium">
                  ${getTotalValue(stage.leads).toLocaleString()} total value
                </p>
              </div>

              {/* Leads */}
              <div className="flex-1 overflow-y-auto p-3 space-y-3">
                {stage.leads
                  .filter(
                    (lead) =>
                      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      lead.company.toLowerCase().includes(searchQuery.toLowerCase())
                  )
                  .map((lead) => (
                    <div
                      key={lead.id}
                      draggable
                      onDragStart={() => handleDragStart(lead, stage.id)}
                      onClick={() => setSelectedLead(lead)}
                      className="bg-slate-800/80 border border-slate-700/50 rounded-xl p-4 cursor-grab active:cursor-grabbing hover:border-purple-500/30 transition-all group"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-semibold text-sm">
                            {lead.avatar}
                          </div>
                          <div>
                            <p className="text-white font-medium">{lead.name}</p>
                            <p className="text-slate-400 text-sm flex items-center gap-1">
                              <Building className="w-3 h-3" />
                              {lead.company}
                            </p>
                          </div>
                        </div>
                        <button className="p-1 text-slate-500 hover:text-white opacity-0 group-hover:opacity-100 transition-all">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 mb-3">
                        {lead.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className={`px-2 py-0.5 rounded text-xs font-medium ${getTagColor(tag)}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-slate-700/50">
                        <div className="flex items-center gap-1 text-green-400 font-semibold">
                          <DollarSign className="w-4 h-4" />
                          <span>{lead.value.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-1 text-slate-500 text-xs">
                          <Clock className="w-3 h-3" />
                          <span>{lead.lastContact}</span>
                        </div>
                      </div>

                      {/* Quick Actions */}
                      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-700/50 opacity-0 group-hover:opacity-100 transition-all">
                        <button className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 bg-slate-700 text-slate-300 rounded-lg text-xs hover:bg-slate-600 transition-colors">
                          <Phone className="w-3 h-3" />
                          Call
                        </button>
                        <button className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 bg-slate-700 text-slate-300 rounded-lg text-xs hover:bg-slate-600 transition-colors">
                          <Mail className="w-3 h-3" />
                          Email
                        </button>
                        <button className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 bg-slate-700 text-slate-300 rounded-lg text-xs hover:bg-slate-600 transition-colors">
                          <Calendar className="w-3 h-3" />
                          Meet
                        </button>
                      </div>
                    </div>
                  ))}

                {/* Add Lead Button */}
                <button className="w-full p-3 border-2 border-dashed border-slate-700 rounded-xl text-slate-500 hover:text-purple-400 hover:border-purple-500/50 transition-all flex items-center justify-center gap-2">
                  <Plus className="w-4 h-4" />
                  <span className="text-sm">Add Lead</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lead Detail Modal */}
      {selectedLead && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedLead(null)}
        >
          <div
            className="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-lg p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-xl">
                  {selectedLead.avatar}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">{selectedLead.name}</h2>
                  <p className="text-slate-400 flex items-center gap-1">
                    <Building className="w-4 h-4" />
                    {selectedLead.company}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedLead(null)}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
              >
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-xl">
                <Mail className="w-5 h-5 text-purple-400" />
                <span className="text-white">{selectedLead.email}</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-xl">
                <DollarSign className="w-5 h-5 text-green-400" />
                <span className="text-white">Deal Value: ${selectedLead.value.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-xl">
                <Clock className="w-5 h-5 text-blue-400" />
                <span className="text-white">Last Contact: {selectedLead.lastContact}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-6">
              {selectedLead.tags.map((tag) => (
                <span
                  key={tag}
                  className={`px-3 py-1 rounded-lg text-sm font-medium ${getTagColor(tag)}`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-medium hover:from-purple-700 hover:to-blue-700 transition-all">
                <Phone className="w-5 h-5" />
                Call Now
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-slate-700 text-white rounded-xl font-medium hover:bg-slate-600 transition-all">
                <Mail className="w-5 h-5" />
                Send Email
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CRMPipeline;
