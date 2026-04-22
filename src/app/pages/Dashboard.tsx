import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FileText,
  Clock,
  Hash,
  ExternalLink,
  Sparkles,
  CalendarDays,
  ChevronDown,
} from 'lucide-react';
import { useStore, FilterPeriod } from '../store/useStore';
import { mockTrends, analyticsData } from '../data/mockData';

const filterLabels: Record<FilterPeriod, string> = {
  last7: 'Last 7 Days',
  last30: 'Last 30 Days',
  last3months: 'Last 3 Months',
  alltime: 'All Time',
};

const platformConfig: Record<string, { bg: string; text: string; dot: string }> = {
  LinkedIn:  { bg: 'bg-blue-100',   text: 'text-blue-700',   dot: 'bg-blue-600' },
  Instagram: { bg: 'bg-pink-100',   text: 'text-pink-700',   dot: 'bg-pink-500' },
  Twitter:   { bg: 'bg-slate-100',  text: 'text-slate-700',  dot: 'bg-slate-600' },
  Facebook:  { bg: 'bg-indigo-100', text: 'text-indigo-700', dot: 'bg-indigo-600' },
};

const tableTrends = mockTrends.slice(0, 8);

export function Dashboard() {
  const navigate = useNavigate();
  const { filterPeriod, setFilterPeriod } = useStore();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const data = analyticsData[filterPeriod];

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(t);
  }, [filterPeriod]);

  const cards = [
    {
      label: 'Total Posts',
      value: data.totalPosts,
      icon: FileText,
      sub: 'Posts created & generated',
      color: 'from-purple-500 to-violet-500',
      glow: 'shadow-purple-200/50',
    },
    {
      label: 'Pending Posts',
      value: data.pendingPosts,
      icon: Clock,
      sub: 'Awaiting publish or schedule',
      color: 'from-pink-500 to-rose-500',
      glow: 'shadow-pink-200/50',
    },
    {
      label: 'Total Topics',
      value: data.totalTopics,
      icon: Hash,
      sub: 'Trending topics engaged with',
      color: 'from-violet-500 to-blue-500',
      glow: 'shadow-violet-200/50',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header Row */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome back, Alex. Here's your content engine overview.</p>
        </div>

        {/* Filter Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-purple-200 text-sm font-medium text-gray-700 hover:border-purple-400 hover:text-purple-700 transition-all shadow-sm"
          >
            {filterLabels[filterPeriod]}
            <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>
          {isDropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-44 bg-white rounded-xl border border-purple-100 shadow-xl shadow-purple-100/40 z-50 overflow-hidden">
              {(Object.keys(filterLabels) as FilterPeriod[]).map((key) => (
                <button
                  key={key}
                  onClick={() => { setFilterPeriod(key); setIsDropdownOpen(false); }}
                  className={`w-full px-4 py-2.5 text-sm text-left transition-colors ${
                    filterPeriod === key
                      ? 'bg-gradient-to-r from-purple-50 to-pink-50 text-purple-700 font-semibold'
                      : 'text-gray-700 hover:bg-purple-50'
                  }`}
                >
                  {filterLabels[key]}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Section 2: Analytics Cards */}
      <div className="grid grid-cols-3 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="backdrop-blur-xl bg-white/90 rounded-2xl border border-purple-100 p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between mb-5">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg ${card.glow}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="px-2.5 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">Active</span>
              </div>
              {isLoading ? (
                <>
                  <div className="h-8 w-20 bg-gray-200 rounded-lg animate-pulse mb-2" />
                  <div className="h-4 w-32 bg-gray-100 rounded animate-pulse" />
                </>
              ) : (
                <>
                  <p className="text-4xl font-bold text-gray-900 mb-1">{card.value.toLocaleString()}</p>
                  <p className="text-sm text-gray-500">{card.label}</p>
                  <p className="text-xs text-gray-400 mt-1">{card.sub}</p>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Section 3: Trending Topics Table */}
      <div className="backdrop-blur-xl bg-white/90 rounded-2xl border border-purple-100 shadow-lg overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 border-b border-purple-50">
          <h2 className="text-xl font-semibold text-gray-900">Trending Topics</h2>
          <button
            onClick={() => navigate('/trending-topics')}
            className="text-sm text-purple-600 hover:text-purple-700 font-medium flex items-center gap-1.5 hover:underline"
          >
            View all <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50/80 border-b border-purple-50">
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider w-10">#</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Topic Title</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Platform</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date Added</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-50">
              {tableTrends.map((trend, idx) => {
                const platform = platformConfig[trend.platform];
                return (
                  <tr key={trend.id} className="hover:bg-purple-50/30 transition-colors group">
                    <td className="px-6 py-4 text-sm text-gray-500 font-medium">{idx + 1}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2.5">
                        <button
                          onClick={() => navigate('/trending-topics')}
                          className="text-sm font-semibold text-gray-900 hover:text-purple-700 transition-colors group-hover:text-purple-700 text-left"
                        >
                          {trend.title}
                        </button>
                        {trend.badge && (
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${
                              trend.badge === 'Hot'
                                ? 'bg-orange-100 text-orange-700 border border-orange-200'
                                : 'bg-green-100 text-green-700 border border-green-200'
                            }`}
                          >
                            {trend.badge === 'Hot' ? '🔥 Hot' : '✨ New'}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${platform.bg} ${platform.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${platform.dot}`} />
                        {trend.platform}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-500">{trend.dateAdded}</td>
                    <td className="px-4 py-4">
                      <button
                        onClick={() => navigate('/trending-topics')}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-50 text-purple-700 hover:bg-purple-100 transition-colors"
                      >
                        Explore
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Section 4: Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="flex gap-4">
          <button
            onClick={() => navigate('/content-studio')}
            className="flex-1 max-w-xs flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold text-sm transition-all shadow-lg shadow-purple-200/50 hover:-translate-y-0.5"
          >
            <Sparkles className="w-4 h-4" />
            Create New Post
          </button>
          <button
            onClick={() => navigate('/content-calendar')}
            className="flex-1 max-w-xs flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-white border-2 border-purple-200 hover:border-purple-400 text-purple-700 font-semibold text-sm transition-all shadow-sm hover:-translate-y-0.5 hover:shadow-md"
          >
            <CalendarDays className="w-4 h-4" />
            Content Calendar
          </button>
        </div>
      </div>
    </div>
  );
}
