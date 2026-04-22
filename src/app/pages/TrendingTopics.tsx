import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ChevronRight,
  Sparkles,
  TrendingUp,
  ArrowRight,
  Lightbulb,
} from 'lucide-react';
import { useStore, TrendTopic, PostIdea } from '../store/useStore';
import { mockTrends } from '../data/mockData';

const platformStyles: Record<string, { bg: string; text: string; border: string; badge: string }> = {
  LinkedIn:  { bg: 'bg-blue-50',   text: 'text-blue-700',   border: 'border-blue-200',   badge: 'bg-blue-600' },
  Instagram: { bg: 'bg-pink-50',   text: 'text-pink-700',   border: 'border-pink-200',   badge: 'bg-gradient-to-r from-purple-500 to-pink-500' },
  Twitter:   { bg: 'bg-gray-50',   text: 'text-gray-700',   border: 'border-gray-200',   badge: 'bg-gray-900' },
  Facebook:  { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200', badge: 'bg-indigo-600' },
};

const engagementConfig: Record<string, { color: string; dot: string }> = {
  High:   { color: 'text-green-700',  dot: 'bg-green-500' },
  Medium: { color: 'text-amber-700',  dot: 'bg-amber-500' },
  Low:    { color: 'text-gray-500',   dot: 'bg-gray-400' },
};

export function TrendingTopics() {
  const navigate = useNavigate();
  const { setSelectedTopic, setSelectedPostIdea } = useStore();
  const [selectedTrend, setSelectedTrend] = useState<TrendTopic | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(t);
  }, []);

  const handlePickWithAI = (idea: PostIdea) => {
    if (!selectedTrend) return;
    setSelectedTopic(selectedTrend);
    setSelectedPostIdea(idea);
    setSelectedTrend(null);
    navigate('/content-studio');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Trending Topics</h1>
        <p className="text-gray-500 mt-1">AI-monitored trends across your connected platforms — updated every 15 minutes</p>
      </div>

      {/* Topic Grid */}
      {isLoading ? (
        <div className="grid grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-purple-100 p-5 bg-white animate-pulse">
              <div className="h-6 w-20 bg-gray-200 rounded-full mb-4" />
              <div className="h-5 w-full bg-gray-200 rounded mb-3" />
              <div className="h-4 w-full bg-gray-100 rounded mb-2" />
              <div className="h-4 w-3/4 bg-gray-100 rounded mb-5" />
              <div className="flex gap-2 mb-5">
                <div className="h-5 w-16 bg-gray-100 rounded-full" />
                <div className="h-5 w-16 bg-gray-100 rounded-full" />
              </div>
              <div className="h-9 w-full bg-gray-200 rounded-lg" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-5 xl:grid-cols-4 lg:grid-cols-2 md:grid-cols-2">
          {mockTrends.map((trend) => {
            const ps = platformStyles[trend.platform];
            const eng = engagementConfig[trend.engagementPotential];
            return (
              <motion.div
                key={trend.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl border border-purple-100 p-5 shadow-sm hover:shadow-lg hover:border-purple-200 transition-all cursor-pointer group flex flex-col"
                onClick={() => setSelectedTrend(trend)}
              >
                {/* Top Row: Platform Badge + Hot/New */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${ps.bg} ${ps.text} border ${ps.border}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${ps.badge.startsWith('bg-gradient') ? '' : ps.badge}`} />
                    {trend.platform}
                  </span>
                  {trend.badge && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      trend.badge === 'Hot'
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {trend.badge === 'Hot' ? '🔥 Hot' : '✨ New'}
                    </span>
                  )}
                </div>

                {/* Topic Title */}
                <h3 className="text-sm font-bold text-gray-900 mb-2 leading-snug group-hover:text-purple-700 transition-colors">
                  {trend.title}
                </h3>

                {/* AI Description */}
                <p className="text-xs text-gray-500 leading-relaxed mb-4 flex-1 line-clamp-3">
                  {trend.description}
                </p>

                {/* Engagement Potential */}
                <div className="flex items-center gap-1.5 mb-3">
                  <span className={`w-2 h-2 rounded-full ${eng.dot}`} />
                  <span className={`text-xs font-semibold ${eng.color}`}>
                    {trend.engagementPotential} Engagement
                  </span>
                </div>

                {/* Hashtags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {trend.hashtags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-full bg-purple-50 text-purple-600 text-[10px] font-medium border border-purple-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Explore Button */}
                <button
                  onClick={(e) => { e.stopPropagation(); setSelectedTrend(trend); }}
                  className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold text-xs transition-all shadow-md shadow-purple-200/40"
                >
                  Explore Topic
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Slide-Over Panel */}
      <AnimatePresence>
        {selectedTrend && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
              onClick={() => setSelectedTrend(null)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed inset-y-0 right-0 w-[520px] bg-white shadow-2xl z-50 flex flex-col overflow-hidden"
            >
              {/* Drawer Header */}
              <div className="flex items-start justify-between p-6 border-b border-purple-100 bg-gradient-to-r from-purple-50/50 to-pink-50/50">
                <div className="flex-1 pr-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${platformStyles[selectedTrend.platform].bg} ${platformStyles[selectedTrend.platform].text} border ${platformStyles[selectedTrend.platform].border}`}>
                      {selectedTrend.platform}
                    </span>
                    {selectedTrend.badge && (
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${selectedTrend.badge === 'Hot' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>
                        {selectedTrend.badge === 'Hot' ? '🔥 Hot' : '✨ New'}
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 leading-snug">{selectedTrend.title}</h2>
                  <p className="text-sm text-gray-500 mt-2 leading-relaxed">{selectedTrend.description}</p>
                </div>
                <button
                  onClick={() => setSelectedTrend(null)}
                  className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Post Ideas */}
              <div className="flex-1 overflow-y-auto p-6">
                <div className="flex items-center gap-2 mb-5">
                  <Lightbulb className="w-4 h-4 text-purple-600" />
                  <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide">
                    5 Post Ideas Generated by AI
                  </h3>
                </div>
                <div className="space-y-4">
                  {selectedTrend.postIdeas.map((idea, idx) => (
                    <motion.div
                      key={idea.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.07 }}
                      className="p-5 rounded-xl border border-purple-100 bg-gradient-to-br from-purple-50/40 to-pink-50/30 hover:border-purple-300 hover:shadow-md transition-all group"
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0">
                            {idx + 1}
                          </span>
                          <h4 className="text-sm font-bold text-gray-900 leading-snug">{idea.title}</h4>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 italic mb-2 pl-7">"{idea.hook}"</p>
                      <p className="text-xs text-gray-600 mb-4 pl-7 leading-relaxed">{idea.description}</p>
                      <div className="pl-7">
                        <button
                          onClick={() => handlePickWithAI(idea)}
                          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold text-xs transition-all shadow-md shadow-purple-200/40"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          Pick
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-purple-100 bg-gray-50/50">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <TrendingUp className="w-3.5 h-3.5 text-purple-500" />
                  Select a post idea above to open it in Content Studio with AI-generated copy & visuals
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
