import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Eye,
  Users,
  Award,
  CheckCircle2,
  AlertCircle,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { mockActivity, ActivityPost } from '../data/mockData';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const ROWS_PER_PAGE = 10;

const platformConfig: Record<string, { bg: string; text: string; dot: string }> = {
  LinkedIn:  { bg: 'bg-blue-50',   text: 'text-blue-700',   dot: 'bg-blue-600' },
  Instagram: { bg: 'bg-pink-50',   text: 'text-pink-700',   dot: 'bg-pink-500' },
  Twitter:   { bg: 'bg-gray-100',  text: 'text-gray-700',   dot: 'bg-gray-600' },
  Facebook:  { bg: 'bg-indigo-50', text: 'text-indigo-700', dot: 'bg-indigo-600' },
};

const statusConfig: Record<string, { bg: string; text: string; icon: React.ElementType }> = {
  Published: { bg: 'bg-green-100', text: 'text-green-700', icon: CheckCircle2 },
  Failed:    { bg: 'bg-red-100',   text: 'text-red-700',   icon: AlertCircle },
  Pending:   { bg: 'bg-amber-100', text: 'text-amber-700', icon: Clock },
};

function getEngagementColor(rate: number): string {
  if (rate >= 4) return 'text-green-600';
  if (rate >= 2) return 'text-amber-600';
  return 'text-red-500';
}

function getEngagementBg(rate: number): string {
  if (rate >= 4) return 'bg-green-100';
  if (rate >= 2) return 'bg-amber-100';
  return 'bg-red-100';
}

export function RecentActivity() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPost, setSelectedPost] = useState<ActivityPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(t);
  }, []);

  const totalPages = Math.ceil(mockActivity.length / ROWS_PER_PAGE);
  const paginatedData = mockActivity.slice(
    (currentPage - 1) * ROWS_PER_PAGE,
    currentPage * ROWS_PER_PAGE
  );

  // Summary stats
  const published = mockActivity.filter((p) => p.status === 'Published');
  const avgReach = published.length
    ? Math.round(published.reduce((sum, p) => sum + p.reach, 0) / published.length)
    : 0;
  const platformCounts = published.reduce((acc, p) => {
    acc[p.platform] = (acc[p.platform] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const topPlatform = Object.entries(platformCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'LinkedIn';

  const summaryStats = [
    { label: 'Total Published', value: `${published.length}`, icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Avg. Reach', value: `${avgReach.toLocaleString()}`, icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Top Platform', value: topPlatform, icon: Award, color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Recent Activity</h1>
        <p className="text-gray-500 mt-1">Published content history and performance metrics</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4">
        {summaryStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl border border-purple-100 px-5 py-4 flex items-center gap-4 shadow-sm">
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center flex-shrink-0`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Table */}
      <div className="backdrop-blur-xl bg-white/90 rounded-2xl border border-purple-100 shadow-lg overflow-hidden">
        <div className="px-6 py-5 border-b border-purple-50 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Published Posts</h2>
            <p className="text-sm text-gray-500 mt-0.5">{mockActivity.length} total posts</p>
          </div>
          <div className="flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600 font-medium">Performance Overview</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50/80 border-b border-purple-50">
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider w-10">#</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Post Title</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Platform</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Published</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Reach</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Impressions</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Engagement</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-50">
              {isLoading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="px-6 py-4"><div className="h-4 w-4 bg-gray-200 rounded" /></td>
                    <td className="px-4 py-4"><div className="h-4 w-56 bg-gray-200 rounded" /></td>
                    <td className="px-4 py-4"><div className="h-5 w-20 bg-gray-200 rounded-full" /></td>
                    <td className="px-4 py-4"><div className="h-4 w-20 bg-gray-200 rounded" /></td>
                    <td className="px-4 py-4"><div className="h-4 w-12 bg-gray-200 rounded ml-auto" /></td>
                    <td className="px-4 py-4"><div className="h-4 w-14 bg-gray-200 rounded ml-auto" /></td>
                    <td className="px-4 py-4"><div className="h-5 w-16 bg-gray-200 rounded mx-auto" /></td>
                    <td className="px-4 py-4"><div className="h-5 w-20 bg-gray-200 rounded-full mx-auto" /></td>
                  </tr>
                ))
              ) : (
                paginatedData.map((post, idx) => {
                  const platform = platformConfig[post.platform];
                  const status = statusConfig[post.status];
                  const StatusIcon = status.icon;
                  const engColor = getEngagementColor(post.engagementRate);
                  const engBg = getEngagementBg(post.engagementRate);
                  const rowNumber = (currentPage - 1) * ROWS_PER_PAGE + idx + 1;

                  return (
                    <motion.tr
                      key={post.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: idx * 0.04 }}
                      className="hover:bg-purple-50/20 transition-colors group"
                    >
                      <td className="px-6 py-4 text-sm text-gray-400 font-medium">{rowNumber}</td>
                      <td className="px-4 py-4 max-w-[240px]">
                        <button
                          onClick={() => setSelectedPost(post)}
                          className="text-sm font-semibold text-gray-900 hover:text-purple-700 transition-colors text-left flex items-center gap-1.5 group/btn"
                        >
                          <span className="truncate block max-w-[200px]">{post.title}</span>
                          <ExternalLink className="w-3 h-3 opacity-0 group-hover/btn:opacity-100 flex-shrink-0 text-purple-500 transition-opacity" />
                        </button>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${platform.bg} ${platform.text}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${platform.dot}`} />
                          {post.platform}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600">{post.publishedDate}</td>
                      <td className="px-4 py-4 text-sm text-gray-900 font-semibold text-right">
                        {post.reach > 0 ? post.reach.toLocaleString() : '—'}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-900 font-semibold text-right">
                        {post.impressions > 0 ? post.impressions.toLocaleString() : '—'}
                      </td>
                      <td className="px-4 py-4 text-center">
                        {post.engagementRate > 0 ? (
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${engBg} ${engColor}`}>
                            <Eye className="w-3 h-3" />
                            {post.engagementRate.toFixed(1)}%
                          </span>
                        ) : (
                          <span className="text-xs text-gray-400">—</span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${status.bg} ${status.text}`}>
                          <StatusIcon className="w-3 h-3" />
                          {post.status}
                        </span>
                      </td>
                    </motion.tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!isLoading && totalPages > 1 && (
          <div className="px-6 py-4 border-t border-purple-50 flex items-center justify-between">
            <p className="text-sm text-gray-500">
              Showing{' '}
              <span className="font-semibold text-gray-900">
                {(currentPage - 1) * ROWS_PER_PAGE + 1}–{Math.min(currentPage * ROWS_PER_PAGE, mockActivity.length)}
              </span>{' '}
              of <span className="font-semibold text-gray-900">{mockActivity.length}</span> posts
            </p>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg text-gray-500 hover:bg-purple-50 hover:text-purple-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 rounded-lg text-sm font-semibold transition-all ${
                    currentPage === page
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md shadow-purple-200/50'
                      : 'text-gray-600 hover:bg-purple-50 hover:text-purple-700'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg text-gray-500 hover:bg-purple-50 hover:text-purple-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Post Preview Modal */}
      <AnimatePresence>
        {selectedPost && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
              onClick={() => setSelectedPost(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none p-4"
            >
              <div className="bg-white rounded-2xl shadow-2xl border border-purple-100 w-full max-w-2xl pointer-events-auto overflow-hidden max-h-[90vh] flex flex-col">
                {/* Modal Header */}
                <div className="flex items-start justify-between p-6 border-b border-purple-100 bg-gradient-to-r from-purple-50/50 to-pink-50/50">
                  <div className="flex-1 pr-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${platformConfig[selectedPost.platform].bg} ${platformConfig[selectedPost.platform].text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${platformConfig[selectedPost.platform].dot}`} />
                        {selectedPost.platform}
                      </span>
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${statusConfig[selectedPost.status].bg} ${statusConfig[selectedPost.status].text}`}>
                        {selectedPost.publishedDate}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 leading-snug">{selectedPost.title}</h3>
                  </div>
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="overflow-y-auto flex-1">
                  {/* Image */}
                  {selectedPost.imageUrl && (
                    <div className="h-48 overflow-hidden">
                      <ImageWithFallback
                        src={selectedPost.imageUrl}
                        alt={selectedPost.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {/* Performance Stats */}
                  <div className="grid grid-cols-3 gap-4 p-6 border-b border-purple-50">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900">{selectedPost.reach > 0 ? selectedPost.reach.toLocaleString() : '—'}</p>
                      <p className="text-xs text-gray-500 mt-1">Reach</p>
                    </div>
                    <div className="text-center border-x border-purple-50">
                      <p className="text-2xl font-bold text-gray-900">{selectedPost.impressions > 0 ? selectedPost.impressions.toLocaleString() : '—'}</p>
                      <p className="text-xs text-gray-500 mt-1">Impressions</p>
                    </div>
                    <div className="text-center">
                      <p className={`text-2xl font-bold ${getEngagementColor(selectedPost.engagementRate)}`}>
                        {selectedPost.engagementRate > 0 ? `${selectedPost.engagementRate.toFixed(1)}%` : '—'}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">Engagement Rate</p>
                    </div>
                  </div>

                  {/* Post Body */}
                  <div className="p-6">
                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Post Content</h4>
                    <div className="bg-purple-50/30 rounded-xl p-5 border border-purple-100">
                      <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{selectedPost.body}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}