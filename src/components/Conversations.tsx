import React from 'react';
import {
  Search,
  Send,
  Paperclip,
  MoreHorizontal,
  Phone,
  Video,
  Star,
  Archive,
  Trash2,
  Filter,
  ChevronDown,
  Check,
  CheckCheck,
  Clock,
} from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'contact';
  time: string;
  status?: 'sent' | 'delivered' | 'read';
}

interface Conversation {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  messages: Message[];
}

const conversations: Conversation[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    avatar: 'SJ',
    lastMessage: "That sounds great! I'll review the proposal and get back to you.",
    time: '2 min ago',
    unread: 2,
    online: true,
    messages: [
      { id: 1, text: 'Hi Sarah! Thanks for your interest in our platform.', sender: 'user', time: '10:30 AM', status: 'read' },
      { id: 2, text: "Hi! Yes, I've been looking for a solution like this for a while.", sender: 'contact', time: '10:32 AM' },
      { id: 3, text: 'Great! I can schedule a demo to show you all the features.', sender: 'user', time: '10:35 AM', status: 'read' },
      { id: 4, text: "That would be perfect. I'm available tomorrow afternoon.", sender: 'contact', time: '10:38 AM' },
      { id: 5, text: "I'll send over a proposal with pricing options as well.", sender: 'user', time: '10:40 AM', status: 'delivered' },
      { id: 6, text: "That sounds great! I'll review the proposal and get back to you.", sender: 'contact', time: '10:42 AM' },
    ],
  },
  {
    id: 2,
    name: 'Michael Chen',
    avatar: 'MC',
    lastMessage: 'Can we reschedule our call to Thursday?',
    time: '15 min ago',
    unread: 1,
    online: true,
    messages: [
      { id: 1, text: 'Hey Michael, just following up on our conversation.', sender: 'user', time: '9:00 AM', status: 'read' },
      { id: 2, text: 'Can we reschedule our call to Thursday?', sender: 'contact', time: '9:45 AM' },
    ],
  },
  {
    id: 3,
    name: 'Emily Davis',
    avatar: 'ED',
    lastMessage: 'The integration is working perfectly now!',
    time: '1 hour ago',
    unread: 0,
    online: false,
    messages: [
      { id: 1, text: 'The integration is working perfectly now!', sender: 'contact', time: '8:30 AM' },
    ],
  },
  {
    id: 4,
    name: 'James Wilson',
    avatar: 'JW',
    lastMessage: "I've sent the contract for review.",
    time: '2 hours ago',
    unread: 0,
    online: false,
    messages: [
      { id: 1, text: "I've sent the contract for review.", sender: 'user', time: '7:00 AM', status: 'read' },
    ],
  },
  {
    id: 5,
    name: 'Lisa Anderson',
    avatar: 'LA',
    lastMessage: 'Looking forward to the demo!',
    time: '3 hours ago',
    unread: 0,
    online: true,
    messages: [
      { id: 1, text: 'Looking forward to the demo!', sender: 'contact', time: '6:30 AM' },
    ],
  },
  {
    id: 6,
    name: 'Robert Brown',
    avatar: 'RB',
    lastMessage: 'Thanks for the quick response.',
    time: 'Yesterday',
    unread: 0,
    online: false,
    messages: [
      { id: 1, text: 'Thanks for the quick response.', sender: 'contact', time: 'Yesterday' },
    ],
  },
  {
    id: 7,
    name: 'Amanda White',
    avatar: 'AW',
    lastMessage: 'Can you send me the pricing details?',
    time: 'Yesterday',
    unread: 0,
    online: false,
    messages: [
      { id: 1, text: 'Can you send me the pricing details?', sender: 'contact', time: 'Yesterday' },
    ],
  },
  {
    id: 8,
    name: 'David Miller',
    avatar: 'DM',
    lastMessage: 'The team loved the presentation!',
    time: '2 days ago',
    unread: 0,
    online: false,
    messages: [
      { id: 1, text: 'The team loved the presentation!', sender: 'contact', time: '2 days ago' },
    ],
  },
];

const Conversations: React.FC = () => {
  const [selectedConversation, setSelectedConversation] = React.useState<Conversation>(conversations[0]);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [newMessage, setNewMessage] = React.useState('');
  const [messages, setMessages] = React.useState<Message[]>(conversations[0].messages);

  const handleSelectConversation = (conversation: Conversation) => {
    setSelectedConversation(conversation);
    setMessages(conversation.messages);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const message: Message = {
      id: messages.length + 1,
      text: newMessage,
      sender: 'user',
      time: 'Just now',
      status: 'sent',
    };

    setMessages([...messages, message]);
    setNewMessage('');
  };

  const filteredConversations = conversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 lg:p-8 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white">Conversations</h1>
          <p className="text-slate-400 mt-1">Manage your customer communications</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex gap-6 min-h-0">
        {/* Conversations List */}
        <div className="w-80 flex-shrink-0 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl flex flex-col">
          {/* Search */}
          <div className="p-4 border-b border-slate-700">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-all"
              />
            </div>
            <div className="flex items-center gap-2 mt-3">
              <button className="flex items-center gap-1 px-3 py-1.5 bg-purple-600/20 text-purple-400 rounded-lg text-sm border border-purple-500/30">
                All
              </button>
              <button className="flex items-center gap-1 px-3 py-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg text-sm transition-colors">
                Unread
              </button>
              <button className="flex items-center gap-1 px-3 py-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg text-sm transition-colors">
                Starred
              </button>
            </div>
          </div>

          {/* Conversation List */}
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.map((conversation) => (
              <button
                key={conversation.id}
                onClick={() => handleSelectConversation(conversation)}
                className={`w-full p-4 flex items-start gap-3 hover:bg-slate-700/50 transition-colors border-b border-slate-700/50 ${
                  selectedConversation.id === conversation.id ? 'bg-slate-700/50' : ''
                }`}
              >
                <div className="relative flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-semibold">
                    {conversation.avatar}
                  </div>
                  {conversation.online && (
                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-slate-800" />
                  )}
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white font-medium truncate">{conversation.name}</span>
                    <span className="text-slate-500 text-xs flex-shrink-0">{conversation.time}</span>
                  </div>
                  <p className="text-slate-400 text-sm truncate">{conversation.lastMessage}</p>
                </div>
                {conversation.unread > 0 && (
                  <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center text-white text-xs font-medium flex-shrink-0">
                    {conversation.unread}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl flex flex-col min-w-0">
          {/* Chat Header */}
          <div className="p-4 border-b border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-semibold">
                  {selectedConversation.avatar}
                </div>
                {selectedConversation.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-800" />
                )}
              </div>
              <div>
                <p className="text-white font-medium">{selectedConversation.name}</p>
                <p className="text-slate-400 text-sm">
                  {selectedConversation.online ? 'Online' : 'Offline'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-xl transition-colors">
                <Phone className="w-5 h-5" />
              </button>
              <button className="p-2.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-xl transition-colors">
                <Video className="w-5 h-5" />
              </button>
              <button className="p-2.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-xl transition-colors">
                <Star className="w-5 h-5" />
              </button>
              <button className="p-2.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-xl transition-colors">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                      : 'bg-slate-700 text-white'
                  } rounded-2xl px-4 py-3`}
                >
                  <p>{message.text}</p>
                  <div
                    className={`flex items-center gap-1 mt-1 ${
                      message.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <span
                      className={`text-xs ${
                        message.sender === 'user' ? 'text-white/70' : 'text-slate-400'
                      }`}
                    >
                      {message.time}
                    </span>
                    {message.sender === 'user' && message.status && (
                      <span className="text-white/70">
                        {message.status === 'sent' && <Clock className="w-3 h-3" />}
                        {message.status === 'delivered' && <Check className="w-3 h-3" />}
                        {message.status === 'read' && <CheckCheck className="w-3 h-3" />}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-slate-700">
            <form onSubmit={handleSendMessage} className="flex items-center gap-3">
              <button
                type="button"
                className="p-2.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-xl transition-colors"
              >
                <Paperclip className="w-5 h-5" />
              </button>
              <input
                type="text"
                placeholder="Type a message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="flex-1 px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-all"
              />
              <button
                type="submit"
                className="p-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Conversations;
