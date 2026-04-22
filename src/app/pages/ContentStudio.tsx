import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import {
  Copy,
  Trash2,
  Share2,
  Download,
  Wand2,
  X,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Loader2,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface PostCard {
  id: string;
  title: string;
  hook: string;
  content: string;
  hashtags: string[];
  imageUrl: string;
  platform: string;
}

const defaultCards: PostCard[] = [
  {
    id: 'd1',
    title: '5 Ways AI Is Transforming B2B Sales in 2026',
    hook: 'Are you still manually qualifying leads in 2026?',
    content: `Are you still manually qualifying leads in 2026?

Sales teams using AI-powered automation are closing deals 40% faster. Here's what the top 1% of revenue teams are doing differently:

🎯 Predictive Lead Scoring — AI analyzes 200+ behavioral signals to surface your warmest opportunities automatically.

⚡ Personalized Outreach at Scale — Generate hyper-personalized messaging for 1,000 prospects in the time it used to take to write 10.

📊 Real-Time Intent Data — Know exactly when your prospect is actively researching solutions like yours.

🔄 Intelligent Follow-Ups — Never let a hot lead go cold again with context-aware, behavior-triggered sequences.

📈 Revenue Forecasting — Predict your quarter's revenue within 5% accuracy using ML models.

The question isn't whether you should adopt AI. It's how quickly you can do it before your competition does.

What AI tools have transformed your sales process? Comment below 👇`,
    hashtags: ['#AISales', '#B2BGrowth', '#LeadGen', '#SalesTech'],
    imageUrl: 'https://images.unsplash.com/photo-1764304472637-a51608cab6f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    platform: 'LinkedIn',
  },
  {
    id: 'd2',
    title: 'LinkedIn Thought Leadership: The $180K Post Breakdown',
    hook: 'One LinkedIn post. $180K in pipeline generated.',
    content: `One LinkedIn post. $180K in pipeline generated. Here's the exact breakdown.

The post itself:
— 247 words, plain text
— Topic: Why 90% of B2B cold outreach fails
— Posted Tuesday at 8:47 AM
— No hashtags (I was testing)

What happened:
Day 1: 24 likes, 8 comments, 2 DMs
Day 3: 180 likes, 47 comments, 23 DMs
Day 7: 6,200 impressions, 312 engagements, 67 DMs

Pipeline outcome:
— 67 DMs received
— 31 qualified conversations initiated
— 14 discovery calls booked
— 4 proposals submitted
— 2 deals closed ($180K combined ARR)

The variables that drove it:
1. The hook hit a specific pain point everyone privately feels
2. I shared a counterintuitive framework, not a listicle
3. I ended with a question that invited sharing experience
4. I responded to every comment within 2 hours

The biggest lesson: one well-crafted post that genuinely helps people will outperform 30 average posts every time.

What's the best piece of business content you've seen this week?`,
    hashtags: ['#LinkedInMarketing', '#ThoughtLeadership', '#B2BRevenue', '#ContentStrategy'],
    imageUrl: 'https://images.unsplash.com/photo-1769596722541-40dedee6789d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    platform: 'LinkedIn',
  },
  {
    id: 'd3',
    title: 'RevOps: The Function That Changes Everything',
    hook: "Everyone's hiring for RevOps. Most companies don't know what it actually means.",
    content: `Everyone's hiring for RevOps now. Most companies don't know what it actually means.

RevOps is NOT:
❌ Sales Operations with a new title
❌ A catch-all role for "ops stuff"
❌ Just managing your CRM

RevOps actually IS:

The function that aligns Sales, Marketing, and Customer Success around:
1. Unified data (single source of truth for revenue metrics)
2. Shared processes (handoff protocols, SLAs, feedback loops)
3. Integrated technology (your stack working together, not in silos)
4. Revenue forecasting (predicting outcomes, not just reporting them)

The result when done right:
— No more "Sales says one thing, Marketing measures another"
— No more leads falling through the Sales-to-CS handoff crack
— No more arguing about what a "qualified lead" actually means
— Revenue that's measurable, predictable, and improvable

Companies with aligned RevOps functions grow 24% faster on average.

Is your company aligned around a single revenue number?`,
    hashtags: ['#RevOps', '#RevenueOperations', '#B2BStrategy', '#SalesAlignment'],
    imageUrl: 'https://images.unsplash.com/photo-1758691736483-5f600b509962?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    platform: 'LinkedIn',
  },
  {
    id: 'd4',
    title: 'Instagram B2B: 3 Formats That Actually Convert',
    hook: 'B2B brands keep using Instagram wrong. Here are the 3 formats that actually convert.',
    content: `B2B brands keep using Instagram wrong. Here are the 3 formats that actually convert.

Most B2B brands treat Instagram like a brochure. The ones winning treat it like a conversation.

Format 1: The Data Visual
Turn one surprising stat from your industry into a clean, shareable graphic.
Why it works: Decision-makers save and share data that validates their intuitions.

Format 2: The Process Breakdown Carousel
Show exactly how you do something others struggle with.
Example: "This is exactly how we onboard enterprise clients in 48 hours"
Why it works: Specificity builds credibility faster than claims.

Format 3: The Authentic Behind-the-Scenes Reel
30-60 seconds showing real work, real team, real moments.
Why it works: People buy from people. Authenticity creates trust in a world of polished marketing.

What doesn't work:
❌ Product screenshots with "Now available!" captions
❌ Quote graphics with generic inspiration
❌ Repurposed LinkedIn posts without format adaptation

Instagram rewards entertainment + education + authenticity. Lead with all three.

Which format resonates most with your audience?`,
    hashtags: ['#InstagramB2B', '#ContentStrategy', '#SocialMediaMarketing', '#B2BMarketing'],
    imageUrl: 'https://images.unsplash.com/photo-1761195689615-9469b65dac01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    platform: 'Instagram',
  },
  {
    id: 'd5',
    title: 'PLG: How We Reduced CAC by 67% in 8 Months',
    hook: "We cut our customer acquisition cost by 67% in 8 months. Here's the PLG playbook.",
    content: `We cut our Customer Acquisition Cost by 67% in 8 months.

Before: $2,400 CAC. Sales-led. Every lead needed a discovery call.
After: $790 CAC. PLG-assisted. 62% of customers never talk to sales before buying.

Here's exactly what we changed:

Change 1: Free tier redesign
Old: Trial limited by time (14 days)
New: Trial limited by usage (50 operations, not 14 days)
Impact: Trial-to-paid conversion +47%

Change 2: In-product onboarding
Built interactive onboarding checklist inside the product.
Guided users to the 3 features that correlate with conversion.
Impact: Activation rate: 31% → 68%

Change 3: Product Qualified Lead detection
Built PQL score based on usage patterns.
When triggered, sales gets a Slack notification — not an email.
Impact: Response time to hot leads: 4.2 hours → 11 minutes

Change 4: Removed forced demo requirement
Impact: Enterprise conversion rate unchanged. SMB CAC dropped 80%.

Change 5: Viral loop engineering
Built collaboration features requiring teammates to create accounts.
Impact: 34% of new signups now come from existing user invitations

After 8 months:
CAC: $2,400 → $790 | Sales cycle: 47 → 23 days | New customers: +134%

PLG isn't magic. It's engineering your product to sell itself.`,
    hashtags: ['#PLG', '#ProductLedGrowth', '#SaaSGrowth', '#B2BSaaS'],
    imageUrl: 'https://images.unsplash.com/photo-1582384910893-0fcfbd14144f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    platform: 'LinkedIn',
  },
];

const platforms = ['LinkedIn', 'Instagram', 'Twitter', 'Facebook'];

const platformColors: Record<string, string> = {
  LinkedIn:  'bg-blue-100 text-blue-700 border-blue-200',
  Instagram: 'bg-pink-100 text-pink-700 border-pink-200',
  Twitter:   'bg-gray-100 text-gray-700 border-gray-200',
  Facebook:  'bg-indigo-100 text-indigo-700 border-indigo-200',
};

export function ContentStudio() {
  const navigate = useNavigate();
  const { selectedTopic, selectedPostIdea, connectedPlatforms, connectPlatform } = useStore();

  // Build cards from Zustand state or defaults
  const buildCards = useCallback((): PostCard[] => {
    if (selectedTopic && selectedPostIdea) {
      const topicCards: PostCard[] = selectedTopic.postIdeas.map((idea) => ({
        id: idea.id,
        title: idea.title,
        hook: idea.hook,
        content: idea.content,
        hashtags: idea.hashtags,
        imageUrl: idea.imageUrl || defaultCards[0].imageUrl,
        platform: selectedTopic.platform,
      }));
      return topicCards;
    }
    return defaultCards;
  }, [selectedTopic, selectedPostIdea]);

  const [cards, setCards] = useState<PostCard[]>(buildCards);
  const [selectedPlatforms, setSelectedPlatforms] = useState<Record<string, string>>({});
  const [enhancing, setEnhancing] = useState<Record<string, boolean>>({});
  const [connectModal, setConnectModal] = useState<{ open: boolean; platform: string; cardId: string }>({ open: false, platform: '', cardId: '' });
  const [connecting, setConnecting] = useState(false);

  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', containScroll: 'keepSnaps' });
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    setCards(buildCards());
  }, [buildCards]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setCurrentSlide(emblaApi.selectedScrollSnap());
    emblaApi.on('select', onSelect);
    return () => { emblaApi.off('select', onSelect); };
  }, [emblaApi]);

  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();

  const getPlatform = (card: PostCard) => selectedPlatforms[card.id] || card.platform;

  const handleCopy = (card: PostCard) => {
    const text = `${card.content}\n\n${card.hashtags.join(' ')}`;
    navigator.clipboard.writeText(text).then(() => {
      toast.success('Copied to clipboard!', {
        description: 'Post text and hashtags copied successfully.',
      });
    });
  };

  const handleDelete = (cardId: string) => {
    setCards((prev) => prev.filter((c) => c.id !== cardId));
    toast.info('Post removed from carousel');
  };

  const handleEnhance = (cardId: string) => {
    setEnhancing((prev) => ({ ...prev, [cardId]: true }));
    setTimeout(() => {
      setEnhancing((prev) => ({ ...prev, [cardId]: false }));
      toast.success('Image enhanced!', { description: 'AI has refined the visual for better engagement.' });
    }, 2200);
  };

  const handleDownload = (card: PostCard) => {
    const link = document.createElement('a');
    link.href = card.imageUrl;
    link.download = `posts-fusion-${card.id}.jpg`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Downloading image…');
  };

  const handleShareSchedule = (card: PostCard) => {
    const platform = getPlatform(card);
    if (connectedPlatforms.includes(platform)) {
      toast.success(`Scheduled to ${platform}!`, {
        description: 'Your post has been added to the publishing queue.',
        icon: '🚀',
      });
    } else {
      setConnectModal({ open: true, platform, cardId: card.id });
    }
  };

  const handleConnect = () => {
    setConnecting(true);
    setTimeout(() => {
      connectPlatform(connectModal.platform);
      setConnecting(false);
      setConnectModal({ open: false, platform: '', cardId: '' });
      toast.success(`${connectModal.platform} connected!`, {
        description: 'You can now share and schedule posts directly.',
        icon: '✅',
      });
    }, 1800);
  };

  const fromTrendingTopics = !!(selectedTopic && selectedPostIdea);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Content Studio</h1>
          <p className="text-gray-500 mt-1">
            {fromTrendingTopics
              ? `AI-generated content for: "${selectedTopic.title}"`
              : 'AI-powered content workspace — browse, edit, and publish your posts'}
          </p>
        </div>
        {!fromTrendingTopics && (
          <button
            onClick={() => navigate('/trending-topics')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-sm shadow-lg shadow-purple-200/50 hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            <TrendingUp className="w-4 h-4" />
            Pick a Topic First
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Slide indicator */}
      {cards.length > 0 && (
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500">
            Post {currentSlide + 1} of {cards.length}
          </span>
          <div className="flex gap-1.5">
            {cards.map((_, i) => (
              <button
                key={i}
                onClick={() => emblaApi?.scrollTo(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === currentSlide ? 'w-6 bg-purple-500' : 'w-1.5 bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {cards.length === 0 && (
        <div className="text-center py-24 bg-white/80 rounded-2xl border border-purple-100">
          <Sparkles className="w-12 h-12 text-purple-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-700 mb-2">All posts have been removed</h3>
          <p className="text-gray-500 mb-6">Go back to Trending Topics to pick a new topic</p>
          <button
            onClick={() => navigate('/trending-topics')}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-sm"
          >
            Browse Trending Topics
          </button>
        </div>
      )}

      {/* Embla Carousel */}
      {cards.length > 0 && (
        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              <AnimatePresence>
                {cards.map((card) => (
                  <motion.div
                    key={card.id}
                    exit={{ opacity: 0, scale: 0.85, x: -60 }}
                    transition={{ duration: 0.3 }}
                    className="flex-none w-full md:w-[calc(100%-24px)]"
                  >
                    <div className="bg-white rounded-2xl border border-purple-100 shadow-lg overflow-hidden">
                      <div className="grid grid-cols-2 min-h-[580px]">
                        {/* LEFT: AI Image Panel */}
                        <div className="flex flex-col border-r border-purple-100">
                          {/* Image Area */}
                          <div className="relative flex-1 overflow-hidden bg-gradient-to-br from-purple-50 to-pink-50 min-h-[380px]">
                            {enhancing[card.id] ? (
                              <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm z-10">
                                <Loader2 className="w-10 h-10 text-purple-500 animate-spin mb-3" />
                                <p className="text-sm font-medium text-gray-600">Enhancing image with AI…</p>
                              </div>
                            ) : null}
                            <ImageWithFallback
                              src={card.imageUrl}
                              alt={card.title}
                              className="w-full h-full object-cover"
                            />
                            {/* AI Tag */}
                            <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm">
                              <Sparkles className="w-3 h-3 text-purple-300" />
                              <span className="text-[10px] font-semibold text-white">AI Generated</span>
                            </div>
                          </div>

                          {/* Image Actions */}
                          <div className="p-5 flex flex-col gap-3 border-t border-purple-50 bg-gray-50/50">
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Image Controls</p>
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleDownload(card)}
                                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all text-xs font-semibold shadow-sm"
                              >
                                <Download className="w-3.5 h-3.5" />
                                Download
                              </button>
                              <button
                                onClick={() => handleEnhance(card.id)}
                                disabled={enhancing[card.id]}
                                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white transition-all text-xs font-semibold shadow-md shadow-purple-200/40 disabled:opacity-50"
                              >
                                {enhancing[card.id] ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                ) : (
                                  <Wand2 className="w-3.5 h-3.5" />
                                )}
                                {enhancing[card.id] ? 'Enhancing…' : 'Enhance Image'}
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* RIGHT: Post Content Panel */}
                        <div className="flex flex-col">
                          {/* Top Actions Bar */}
                          <div className="flex items-center justify-between px-5 py-3 border-b border-purple-50 bg-gray-50/50">
                            <button
                              onClick={() => handleDelete(card.id)}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-red-500 hover:bg-red-50 hover:text-red-600 transition-colors text-xs font-semibold"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Delete
                            </button>
                            <button
                              onClick={() => handleCopy(card)}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-800 transition-colors text-xs font-semibold shadow-sm"
                            >
                              <Copy className="w-3.5 h-3.5" />
                              Copy Post
                            </button>
                          </div>

                          {/* Content */}
                          <div className="flex-1 overflow-y-auto p-5 space-y-5">
                            {/* Post Body */}
                            <div>
                              <h3 className="text-sm font-bold text-gray-900 mb-3 leading-snug">{card.title}</h3>
                              <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-line bg-purple-50/30 rounded-xl p-4 border border-purple-100 max-h-[220px] overflow-y-auto">
                                {card.content}
                              </div>
                            </div>

                            {/* Hashtags */}
                            <div>
                              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Hashtags</p>
                              <div className="flex flex-wrap gap-1.5">
                                {card.hashtags.map((tag) => (
                                  <button
                                    key={tag}
                                    onClick={() => {
                                      navigator.clipboard.writeText(tag);
                                      toast.success(`Copied ${tag}`);
                                    }}
                                    className="px-2.5 py-1 rounded-full bg-purple-100 border border-purple-200 text-xs text-purple-700 font-medium hover:bg-purple-200 transition-colors cursor-copy"
                                  >
                                    {tag}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Platform Selection */}
                            <div>
                              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Post to:</p>
                              <div className="flex flex-wrap gap-2">
                                {platforms.map((pl) => {
                                  const isSelected = getPlatform(card) === pl;
                                  const isConnected = connectedPlatforms.includes(pl);
                                  return (
                                    <button
                                      key={pl}
                                      onClick={() =>
                                        setSelectedPlatforms((prev) => ({ ...prev, [card.id]: pl }))
                                      }
                                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                                        isSelected
                                          ? `${platformColors[pl]} ring-2 ring-offset-1 ring-purple-400`
                                          : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                                      }`}
                                    >
                                      {pl}
                                      {isConnected && <span className="ml-1 text-green-500">✓</span>}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </div>

                          {/* Share & Schedule CTA */}
                          <div className="p-5 border-t border-purple-50">
                            <button
                              onClick={() => handleShareSchedule(card)}
                              className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold text-sm transition-all shadow-lg shadow-purple-200/50 hover:-translate-y-0.5"
                            >
                              <Share2 className="w-4 h-4" />
                              Share & Schedule
                            </button>
                            <p className="text-xs text-center text-gray-400 mt-2">
                              Posting to <span className="font-semibold text-gray-600">{getPlatform(card)}</span>
                              {connectedPlatforms.includes(getPlatform(card)) ? (
                                <span className="text-green-600 ml-1">· Connected ✓</span>
                              ) : (
                                <span className="text-amber-600 ml-1">· Not connected</span>
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Carousel Navigation */}
          <button
            onClick={scrollPrev}
            disabled={currentSlide === 0}
            className="absolute -left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg border border-purple-100 flex items-center justify-center text-gray-600 hover:text-purple-600 hover:border-purple-300 transition-all disabled:opacity-30 disabled:cursor-not-allowed z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={scrollNext}
            disabled={currentSlide === cards.length - 1}
            className="absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg border border-purple-100 flex items-center justify-center text-gray-600 hover:text-purple-600 hover:border-purple-300 transition-all disabled:opacity-30 disabled:cursor-not-allowed z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Connect Account Modal */}
      <AnimatePresence>
        {connectModal.open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
              onClick={() => !connecting && setConnectModal({ open: false, platform: '', cardId: '' })}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
            >
              <div className="bg-white rounded-2xl shadow-2xl border border-purple-100 p-8 w-full max-w-md pointer-events-auto mx-4">
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-purple-300/40">
                  <Share2 className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 text-center mb-2">Connect Your Account</h3>
                <p className="text-sm text-gray-500 text-center mb-6 leading-relaxed">
                  You haven't connected your{' '}
                  <span className="font-semibold text-gray-800">{connectModal.platform}</span> account yet.
                  Connect now to share directly from Posts Fusion.
                </p>

                {connectedPlatforms.includes(connectModal.platform) ? (
                  <div className="flex flex-col items-center gap-4">
                    <div className="flex items-center gap-2 text-green-600 font-semibold">
                      <CheckCircle2 className="w-5 h-5" />
                      {connectModal.platform} Connected Successfully!
                    </div>
                    <button
                      onClick={() => setConnectModal({ open: false, platform: '', cardId: '' })}
                      className="w-full px-5 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-sm"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <button
                      onClick={handleConnect}
                      disabled={connecting}
                      className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold text-sm transition-all shadow-lg shadow-purple-200/50 disabled:opacity-60"
                    >
                      {connecting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Connecting to {connectModal.platform}…
                        </>
                      ) : (
                        <>
                          Connect {connectModal.platform}
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => setConnectModal({ open: false, platform: '', cardId: '' })}
                      disabled={connecting}
                      className="w-full px-5 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-sm transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}