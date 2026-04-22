import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, X, Zap } from 'lucide-react';

const nudges = [
  {
    title: 'Golden Hour Detected 🔥',
    message: 'Your target audience is most active right now (9–11 AM). Post to maximize reach and drive revenue.',
    cta: 'Create Post',
    path: '/content-studio',
  },
  {
    title: 'New Trending Topic 📈',
    message: '"AI Revenue Intelligence" searches increased 156% this week in your industry.',
    cta: 'Explore Topics',
    path: '/trending-topics',
  },
  {
    title: 'Content Gap Identified ✨',
    message: "You haven't posted in 2 days. Your audience engagement drops 34% after 3 days without content.",
    cta: 'Generate Post',
    path: '/content-studio',
  },
];

export function StrategicNudge() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [nudgeIndex] = useState(() => Math.floor(Math.random() * nudges.length));

  useEffect(() => {
    if (dismissed) return;
    const show = setTimeout(() => setVisible(true), 3000);
    const hide = setTimeout(() => setVisible(false), 12000);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, [dismissed]);

  if (dismissed) return null;

  const nudge = nudges[nudgeIndex];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: 80, y: 10 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: 80 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="fixed bottom-6 right-6 z-50 max-w-sm"
        >
          <div className="relative bg-white rounded-2xl border border-purple-200 p-5 shadow-2xl shadow-purple-200/40">
            {/* Gradient accent bar */}
            <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl bg-gradient-to-r from-purple-500 to-pink-500" />

            <div className="flex items-start gap-3 mt-1">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-300/40">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-gray-900 mb-1">{nudge.title}</h4>
                <p className="text-xs text-gray-600 leading-relaxed mb-3">{nudge.message}</p>
                <div className="flex items-center gap-2">
                  <a
                    href={nudge.path}
                    onClick={() => setVisible(false)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-xs hover:from-purple-600 hover:to-pink-600 transition-all shadow-md shadow-purple-200/50"
                  >
                    <TrendingUp className="w-3 h-3" />
                    {nudge.cta}
                  </a>
                  <button
                    onClick={() => setVisible(false)}
                    className="px-3 py-1.5 rounded-lg text-xs text-gray-500 hover:bg-gray-100 transition-colors font-medium"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
              <button
                onClick={() => { setVisible(false); setDismissed(true); }}
                className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
