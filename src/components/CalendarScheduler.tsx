import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  Video,
  Phone,
  MapPin,
  User,
  X,
  Calendar as CalendarIcon,
} from 'lucide-react';

interface Appointment {
  id: number;
  title: string;
  type: 'call' | 'meeting' | 'video' | 'task';
  time: string;
  duration: string;
  attendee?: string;
  location?: string;
  day: number;
}

const appointments: Appointment[] = [
  { id: 1, title: 'Discovery Call', type: 'call', time: '09:00', duration: '30 min', attendee: 'Sarah Johnson', day: 0 },
  { id: 2, title: 'Product Demo', type: 'video', time: '10:30', duration: '1 hour', attendee: 'Michael Chen', day: 0 },
  { id: 3, title: 'Team Standup', type: 'meeting', time: '14:00', duration: '15 min', location: 'Conference Room A', day: 0 },
  { id: 4, title: 'Client Presentation', type: 'video', time: '09:30', duration: '1 hour', attendee: 'TechCorp Team', day: 1 },
  { id: 5, title: 'Sales Review', type: 'meeting', time: '11:00', duration: '45 min', location: 'Board Room', day: 1 },
  { id: 6, title: 'Follow-up Call', type: 'call', time: '15:00', duration: '20 min', attendee: 'Emily Davis', day: 1 },
  { id: 7, title: 'Strategy Meeting', type: 'meeting', time: '10:00', duration: '2 hours', location: 'Main Office', day: 2 },
  { id: 8, title: 'Onboarding Session', type: 'video', time: '14:30', duration: '1 hour', attendee: 'New Client', day: 2 },
  { id: 9, title: 'Proposal Review', type: 'call', time: '09:00', duration: '45 min', attendee: 'James Wilson', day: 3 },
  { id: 10, title: 'Marketing Sync', type: 'meeting', time: '11:30', duration: '30 min', location: 'Marketing Dept', day: 3 },
  { id: 11, title: 'Investor Call', type: 'video', time: '16:00', duration: '1 hour', attendee: 'Investment Group', day: 3 },
  { id: 12, title: 'Weekly Planning', type: 'meeting', time: '09:00', duration: '1 hour', location: 'Conference Room B', day: 4 },
  { id: 13, title: 'Client Check-in', type: 'call', time: '13:00', duration: '30 min', attendee: 'Lisa Anderson', day: 4 },
  { id: 14, title: 'Training Session', type: 'video', time: '15:30', duration: '1.5 hours', attendee: 'Sales Team', day: 4 },
  { id: 15, title: 'Networking Event', type: 'meeting', time: '18:00', duration: '2 hours', location: 'Downtown Hotel', day: 5 },
];

const timeSlots = [
  '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
];

const CalendarScheduler: React.FC = () => {
  const [currentWeek, setCurrentWeek] = React.useState(0);
  const [selectedAppointment, setSelectedAppointment] = React.useState<Appointment | null>(null);
  const [showNewAppointment, setShowNewAppointment] = React.useState(false);
  const [newAppointment, setNewAppointment] = React.useState({
    title: '',
    type: 'call' as const,
    date: '',
    time: '09:00',
    duration: '30 min',
    attendee: '',
  });

  const getWeekDays = () => {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay() + 1 + currentWeek * 7);

    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      return {
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        date: date.getDate(),
        fullDate: date,
        isToday: date.toDateString() === today.toDateString(),
      };
    });
  };

  const weekDays = getWeekDays();

  const getTypeStyles = (type: string) => {
    switch (type) {
      case 'call':
        return { bg: 'bg-blue-500/20', border: 'border-blue-500/50', text: 'text-blue-400', icon: Phone };
      case 'video':
        return { bg: 'bg-purple-500/20', border: 'border-purple-500/50', text: 'text-purple-400', icon: Video };
      case 'meeting':
        return { bg: 'bg-green-500/20', border: 'border-green-500/50', text: 'text-green-400', icon: MapPin };
      case 'task':
        return { bg: 'bg-orange-500/20', border: 'border-orange-500/50', text: 'text-orange-400', icon: Clock };
      default:
        return { bg: 'bg-slate-500/20', border: 'border-slate-500/50', text: 'text-slate-400', icon: Clock };
    }
  };

  const getAppointmentsForDay = (dayIndex: number) => {
    return appointments.filter((apt) => apt.day === dayIndex);
  };

  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would save to backend
    console.log('Creating appointment:', newAppointment);
    setShowNewAppointment(false);
    setNewAppointment({
      title: '',
      type: 'call',
      date: '',
      time: '09:00',
      duration: '30 min',
      attendee: '',
    });
  };

  return (
    <div className="p-6 lg:p-8 h-full flex flex-col">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white">Calendar</h1>
          <p className="text-slate-400 mt-1">Manage your appointments and schedule</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-800 rounded-xl p-1">
            <button
              onClick={() => setCurrentWeek((prev) => prev - 1)}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCurrentWeek(0)}
              className="px-4 py-2 text-white font-medium hover:bg-slate-700 rounded-lg transition-colors"
            >
              Today
            </button>
            <button
              onClick={() => setCurrentWeek((prev) => prev + 1)}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <button
            onClick={() => setShowNewAppointment(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-medium hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg shadow-purple-500/25"
          >
            <Plus className="w-5 h-5" />
            <span>New Appointment</span>
          </button>
        </div>
      </div>

      {/* Week Header */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-t-2xl">
        <div className="grid grid-cols-8 border-b border-slate-700/50">
          <div className="p-4 text-slate-500 text-sm font-medium">Time</div>
          {weekDays.map((day, index) => (
            <div
              key={index}
              className={`p-4 text-center border-l border-slate-700/50 ${
                day.isToday ? 'bg-purple-500/10' : ''
              }`}
            >
              <p className="text-slate-400 text-sm">{day.day}</p>
              <p
                className={`text-2xl font-bold mt-1 ${
                  day.isToday ? 'text-purple-400' : 'text-white'
                }`}
              >
                {day.date}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 overflow-y-auto bg-slate-800/30 border-x border-b border-slate-700/50 rounded-b-2xl">
        <div className="grid grid-cols-8">
          {/* Time Column */}
          <div className="border-r border-slate-700/50">
            {timeSlots.map((time) => (
              <div
                key={time}
                className="h-20 p-2 text-slate-500 text-sm border-b border-slate-700/50"
              >
                {time}
              </div>
            ))}
          </div>

          {/* Day Columns */}
          {weekDays.map((day, dayIndex) => (
            <div
              key={dayIndex}
              className={`border-r border-slate-700/50 relative ${
                day.isToday ? 'bg-purple-500/5' : ''
              }`}
            >
              {timeSlots.map((time) => (
                <div
                  key={time}
                  className="h-20 border-b border-slate-700/50 relative"
                />
              ))}

              {/* Appointments */}
              {getAppointmentsForDay(dayIndex).map((apt) => {
                const styles = getTypeStyles(apt.type);
                const Icon = styles.icon;
                const startHour = parseInt(apt.time.split(':')[0]);
                const topPosition = (startHour - 8) * 80;

                return (
                  <div
                    key={apt.id}
                    onClick={() => setSelectedAppointment(apt)}
                    className={`absolute left-1 right-1 ${styles.bg} ${styles.border} border rounded-lg p-2 cursor-pointer hover:scale-[1.02] transition-transform`}
                    style={{ top: `${topPosition + 4}px`, minHeight: '72px' }}
                  >
                    <div className="flex items-start gap-2">
                      <Icon className={`w-4 h-4 ${styles.text} flex-shrink-0 mt-0.5`} />
                      <div className="min-w-0 flex-1">
                        <p className="text-white text-sm font-medium truncate">{apt.title}</p>
                        <p className="text-slate-400 text-xs mt-0.5">{apt.time}</p>
                        {apt.attendee && (
                          <p className="text-slate-500 text-xs truncate mt-1">{apt.attendee}</p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Appointment Detail Modal */}
      {selectedAppointment && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedAppointment(null)}
        >
          <div
            className="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-md p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${
                    getTypeStyles(selectedAppointment.type).bg
                  } ${getTypeStyles(selectedAppointment.type).text}`}
                >
                  {React.createElement(getTypeStyles(selectedAppointment.type).icon, {
                    className: 'w-3.5 h-3.5',
                  })}
                  {selectedAppointment.type.charAt(0).toUpperCase() + selectedAppointment.type.slice(1)}
                </span>
                <h2 className="text-xl font-bold text-white mt-3">{selectedAppointment.title}</h2>
              </div>
              <button
                onClick={() => setSelectedAppointment(null)}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-xl">
                <Clock className="w-5 h-5 text-purple-400" />
                <div>
                  <p className="text-white">{selectedAppointment.time}</p>
                  <p className="text-slate-400 text-sm">{selectedAppointment.duration}</p>
                </div>
              </div>
              {selectedAppointment.attendee && (
                <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-xl">
                  <User className="w-5 h-5 text-blue-400" />
                  <span className="text-white">{selectedAppointment.attendee}</span>
                </div>
              )}
              {selectedAppointment.location && (
                <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-xl">
                  <MapPin className="w-5 h-5 text-green-400" />
                  <span className="text-white">{selectedAppointment.location}</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-medium hover:from-purple-700 hover:to-blue-700 transition-all">
                Join Meeting
              </button>
              <button className="flex-1 px-4 py-3 bg-slate-700 text-white rounded-xl font-medium hover:bg-slate-600 transition-all">
                Reschedule
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Appointment Modal */}
      {showNewAppointment && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowNewAppointment(false)}
        >
          <div
            className="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-md p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">New Appointment</h2>
              <button
                onClick={() => setShowNewAppointment(false)}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateAppointment} className="space-y-4">
              <div>
                <label className="block text-slate-400 text-sm mb-2">Title</label>
                <input
                  type="text"
                  value={newAppointment.title}
                  onChange={(e) => setNewAppointment({ ...newAppointment, title: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-all"
                  placeholder="Meeting title"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-400 text-sm mb-2">Type</label>
                <select
                  value={newAppointment.type}
                  onChange={(e) =>
                    setNewAppointment({ ...newAppointment, type: e.target.value as any })
                  }
                  className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-all"
                >
                  <option value="call">Phone Call</option>
                  <option value="video">Video Meeting</option>
                  <option value="meeting">In-Person Meeting</option>
                  <option value="task">Task</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-sm mb-2">Date</label>
                  <input
                    type="date"
                    value={newAppointment.date}
                    onChange={(e) => setNewAppointment({ ...newAppointment, date: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-sm mb-2">Time</label>
                  <select
                    value={newAppointment.time}
                    onChange={(e) => setNewAppointment({ ...newAppointment, time: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-all"
                  >
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-sm mb-2">Attendee</label>
                <input
                  type="text"
                  value={newAppointment.attendee}
                  onChange={(e) => setNewAppointment({ ...newAppointment, attendee: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-all"
                  placeholder="Name or email"
                />
              </div>

              <div className="flex items-center gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowNewAppointment(false)}
                  className="flex-1 px-4 py-3 bg-slate-700 text-white rounded-xl font-medium hover:bg-slate-600 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-medium hover:from-purple-700 hover:to-blue-700 transition-all"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarScheduler;
