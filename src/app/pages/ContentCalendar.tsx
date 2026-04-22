import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { format } from 'date-fns';
import * as Popover from '@radix-ui/react-popover';
import * as AlertDialog from '@radix-ui/react-alert-dialog';
import { toast } from 'sonner';
import {
  CalendarDays,
  Trash2,
  Plus,
  AlertTriangle,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { mockCalendar, CalendarEntry } from '../data/mockData';

const platformConfig: Record<string, { bg: string; text: string; dot: string }> = {
  LinkedIn:  { bg: 'bg-blue-50',   text: 'text-blue-700',   dot: 'bg-blue-600' },
  Instagram: { bg: 'bg-pink-50',   text: 'text-pink-700',   dot: 'bg-pink-500' },
  Twitter:   { bg: 'bg-gray-100',  text: 'text-gray-700',   dot: 'bg-gray-600' },
  Facebook:  { bg: 'bg-indigo-50', text: 'text-indigo-700', dot: 'bg-indigo-600' },
};

const statusConfig: Record<string, { bg: string; text: string; dot: string; icon: React.ElementType }> = {
  Scheduled: { bg: 'bg-blue-100',   text: 'text-blue-700',   dot: 'bg-blue-500',  icon: CalendarDays },
  Draft:     { bg: 'bg-gray-100',   text: 'text-gray-600',   dot: 'bg-gray-400',  icon: Clock },
  Published: { bg: 'bg-green-100',  text: 'text-green-700',  dot: 'bg-green-500', icon: CheckCircle2 },
};

export function ContentCalendar() {
  const navigate = useNavigate();
  const [entries, setEntries] = useState<CalendarEntry[]>(mockCalendar);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [openPicker, setOpenPicker] = useState<string | null>(null);
  const [pickerDates, setPickerDates] = useState<Record<string, Date | undefined>>({});

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  const handleDelete = (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
    setDeleteTarget(null);
    toast.success('Post removed from calendar');
  };

  const handleReschedule = (id: string, date: Date | undefined) => {
    if (!date) return;
    setPickerDates((prev) => ({ ...prev, [id]: date }));
    setEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, scheduledDate: format(date, 'MMM d, yyyy') } : e))
    );
    setOpenPicker(null);
    toast.success('Post rescheduled!', {
      description: `New date: ${format(date, 'MMM d, yyyy')}`,
      icon: '📅',
    });
  };

  const statusCounts = {
    Scheduled: entries.filter((e) => e.status === 'Scheduled').length,
    Draft:     entries.filter((e) => e.status === 'Draft').length,
    Published: entries.filter((e) => e.status === 'Published').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Content Calendar</h1>
          <p className="text-gray-500 mt-1">Your upcoming posts and scheduled content</p>
        </div>
        <button
          onClick={() => navigate('/content-studio')}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold text-sm transition-all shadow-lg shadow-purple-200/50 hover:-translate-y-0.5"
        >
          <Plus className="w-4 h-4" />
          Schedule New Post
        </button>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-3 gap-4">
        {(Object.entries(statusCounts) as [string, number][]).map(([status, count]) => {
          const cfg = statusConfig[status];
          const Icon = cfg.icon;
          return (
            <div key={status} className="bg-white rounded-xl border border-purple-100 px-5 py-4 flex items-center gap-3 shadow-sm">
              <div className={`w-9 h-9 rounded-lg ${cfg.bg} flex items-center justify-center`}>
                <Icon className={`w-4 h-4 ${cfg.text}`} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{count}</p>
                <p className="text-xs text-gray-500">{status}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Table */}
      <div className="backdrop-blur-xl bg-white/90 rounded-2xl border border-purple-100 shadow-lg overflow-hidden">
        <div className="px-6 py-5 border-b border-purple-50">
          <h2 className="text-lg font-semibold text-gray-900">Scheduled Posts</h2>
          <p className="text-sm text-gray-500 mt-0.5">{entries.length} posts in your calendar</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50/80 border-b border-purple-50">
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider w-10">#</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Topic / Post Title</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Platform</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Scheduled Date</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-50">
              {isLoading ? (
                Array.from({ length: 7 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="px-6 py-4"><div className="h-4 w-4 bg-gray-200 rounded" /></td>
                    <td className="px-4 py-4"><div className="h-4 w-64 bg-gray-200 rounded" /></td>
                    <td className="px-4 py-4"><div className="h-5 w-20 bg-gray-200 rounded-full" /></td>
                    <td className="px-4 py-4"><div className="h-4 w-24 bg-gray-200 rounded" /></td>
                    <td className="px-4 py-4"><div className="h-5 w-20 bg-gray-200 rounded-full" /></td>
                    <td className="px-4 py-4"><div className="h-8 w-20 bg-gray-200 rounded-lg mx-auto" /></td>
                  </tr>
                ))
              ) : (
                <AnimatePresence>
                  {entries.map((entry, idx) => {
                    const platform = platformConfig[entry.platform];
                    const status = statusConfig[entry.status];
                    const StatusIcon = status.icon;
                    return (
                      <motion.tr
                        key={entry.id}
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                        transition={{ duration: 0.25 }}
                        className="hover:bg-purple-50/20 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm text-gray-400 font-medium">{idx + 1}</td>
                        <td className="px-4 py-4">
                          <p className="text-sm font-semibold text-gray-900 max-w-[280px] truncate">{entry.topicTitle}</p>
                        </td>
                        <td className="px-4 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${platform.bg} ${platform.text}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${platform.dot}`} />
                            {entry.platform}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-700 font-medium">{entry.scheduledDate}</td>
                        <td className="px-4 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${status.bg} ${status.text}`}>
                            <StatusIcon className="w-3 h-3" />
                            {entry.status}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-center gap-2">
                            {/* Reschedule Date Picker */}
                            <Popover.Root
                              open={openPicker === entry.id}
                              onOpenChange={(open) => setOpenPicker(open ? entry.id : null)}
                            >
                              <Popover.Trigger asChild>
                                <button
                                  className="p-2 rounded-lg text-blue-500 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                                  title="Reschedule"
                                >
                                  <CalendarDays className="w-4 h-4" />
                                </button>
                              </Popover.Trigger>
                              <Popover.Portal>
                                <Popover.Content
                                  className="bg-white rounded-2xl border border-purple-100 shadow-2xl shadow-purple-100/50 z-50 p-3"
                                  sideOffset={8}
                                  align="end"
                                >
                                  <div className="text-xs font-semibold text-gray-500 mb-2 px-2">Select new date</div>
                                  <style>{`
                                    .rdp-day_selected { background-color: #8B5CF6 !important; color: white !important; }
                                    .rdp-day_today { border: 1px solid #EC4899; }
                                    .rdp-button:hover:not(.rdp-day_selected) { background-color: #F3E8FF; }
                                    .rdp { --rdp-accent-color: #8B5CF6; }
                                  `}</style>
                                  <DayPicker
                                    mode="single"
                                    selected={pickerDates[entry.id]}
                                    onSelect={(date) => handleReschedule(entry.id, date)}
                                    fromDate={new Date()}
                                  />
                                </Popover.Content>
                              </Popover.Portal>
                            </Popover.Root>

                            {/* Delete Confirmation */}
                            <AlertDialog.Root
                              open={deleteTarget === entry.id}
                              onOpenChange={(open) => setDeleteTarget(open ? entry.id : null)}
                            >
                              <AlertDialog.Trigger asChild>
                                <button
                                  className="p-2 rounded-lg text-red-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                                  title="Delete"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </AlertDialog.Trigger>
                              <AlertDialog.Portal>
                                <AlertDialog.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50" />
                                <AlertDialog.Content className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl border border-purple-100 shadow-2xl p-8 w-full max-w-md mx-4">
                                  <div className="flex flex-col items-center text-center">
                                    <div className="w-14 h-14 rounded-2xl bg-red-100 flex items-center justify-center mb-4">
                                      <AlertTriangle className="w-7 h-7 text-red-500" />
                                    </div>
                                    <AlertDialog.Title className="text-xl font-bold text-gray-900 mb-2">
                                      Delete Scheduled Post?
                                    </AlertDialog.Title>
                                    <AlertDialog.Description className="text-sm text-gray-500 mb-6 leading-relaxed">
                                      You're about to remove{' '}
                                      <span className="font-semibold text-gray-800">"{entry.topicTitle}"</span>{' '}
                                      from your calendar. This action cannot be undone.
                                    </AlertDialog.Description>
                                    <div className="flex gap-3 w-full">
                                      <AlertDialog.Cancel asChild>
                                        <button className="flex-1 px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-sm transition-colors">
                                          Cancel
                                        </button>
                                      </AlertDialog.Cancel>
                                      <AlertDialog.Action asChild>
                                        <button
                                          onClick={() => handleDelete(entry.id)}
                                          className="flex-1 px-4 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold text-sm transition-colors"
                                        >
                                          Delete Post
                                        </button>
                                      </AlertDialog.Action>
                                    </div>
                                  </div>
                                </AlertDialog.Content>
                              </AlertDialog.Portal>
                            </AlertDialog.Root>
                          </div>
                        </td>
                      </motion.tr>
                    );
                  })}
                </AnimatePresence>
              )}
            </tbody>
          </table>
        </div>

        {!isLoading && entries.length === 0 && (
          <div className="text-center py-16">
            <CalendarDays className="w-12 h-12 text-purple-200 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No scheduled posts</h3>
            <p className="text-gray-400 mb-6 text-sm">Create content in the Studio and add it to your calendar</p>
            <button
              onClick={() => navigate('/content-studio')}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-sm"
            >
              Open Content Studio
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
