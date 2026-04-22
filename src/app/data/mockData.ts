import { TrendTopic } from '../store/useStore';

// ─── Filter-aware analytics ───────────────────────────────────────────────────
export const analyticsData = {
  last7:       { totalPosts: 12,  pendingPosts: 3,  totalTopics: 8 },
  last30:      { totalPosts: 47,  pendingPosts: 11, totalTopics: 24 },
  last3months: { totalPosts: 138, pendingPosts: 32, totalTopics: 67 },
  alltime:     { totalPosts: 412, pendingPosts: 45, totalTopics: 198 },
};

// ─── Trending Topics (8 cards) ────────────────────────────────────────────────
export const mockTrends: TrendTopic[] = [
  {
    id: '1',
    title: 'AI-Powered Sales Automation',
    platform: 'LinkedIn',
    description:
      'AI tools are reshaping B2B sales funnels — automating lead scoring, personalized outreach, and follow-up sequences, reducing manual effort by up to 70%.',
    engagementPotential: 'High',
    hashtags: ['#AISales', '#B2BAutomation', '#SalesTech'],
    badge: 'Hot',
    dateAdded: 'Apr 18, 2026',
    postIdeas: [
      {
        id: '1-1',
        title: '5 Ways AI Is Transforming B2B Sales in 2026',
        hook: 'Are you still manually qualifying leads in 2026?',
        description: 'Thought leadership on how AI tools cut sales cycle time by 40% with real data.',
        hashtags: ['#AISales', '#LeadGen', '#B2BGrowth'],
        imageUrl: 'https://images.unsplash.com/photo-1764304472637-a51608cab6f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `Are you still manually qualifying leads in 2026?

Sales teams using AI-powered automation are closing deals 40% faster. Here's what the top 1% of revenue teams are doing differently:

🎯 Predictive Lead Scoring — AI analyzes 200+ behavioral signals to surface your warmest opportunities automatically.

⚡ Personalized Outreach at Scale — Generate hyper-personalized messaging for 1,000 prospects in the time it used to take to write 10.

📊 Real-Time Intent Data — Know exactly when your prospect is actively researching solutions like yours and reach out at the perfect moment.

🔄 Intelligent Follow-Up Sequences — Never let a hot lead go cold again with context-aware, behavior-triggered follow-ups.

📈 Revenue Forecasting — Predict your quarter's revenue within 5% accuracy using ML models trained on your historical data.

The companies winning in B2B sales today aren't just working harder — they're working smarter with AI.

The question isn't whether you should adopt AI in your sales process. It's how quickly you can do it before your competitors do.

What AI tools have transformed your sales team? Drop a comment below 👇`,
      },
      {
        id: '1-2',
        title: 'The Real Cost of Manual Lead Qualification',
        hook: 'Your sales team is wasting 63% of their time on bad leads.',
        description: 'Data-driven post revealing the hidden cost of manual processes vs AI automation.',
        hashtags: ['#SalesProductivity', '#RevOps', '#AIAutomation'],
        imageUrl: 'https://images.unsplash.com/photo-1758691736483-5f600b509962?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `Your sales team is wasting 63% of their time on leads that will never close.

I know — that number shocked me too when I first saw the data.

Here's what manual lead qualification is actually costing you:

💸 $127,000 average annual cost per SDR in wasted effort on unqualified leads
⏰ 3.5 hours per day spent on administrative tasks instead of actual selling
📉 58% of prospects reached at the wrong time in their buying journey
🚫 43% of deals lost to "no decision" because follow-up arrived too slow

Now here's what companies using AI qualification are reporting:
✅ 67% reduction in time-to-qualify
✅ 3.2× more meetings booked per rep
✅ 45% higher win rates on AI-scored accounts
✅ $340K additional revenue generated per SDR annually

The math is simple. The implementation is getting simpler every day.

AI doesn't replace your sales team — it makes every rep perform like your top 10%.

Are you ready to stop leaving revenue on the table?`,
      },
      {
        id: '1-3',
        title: 'Our Q1 AI Automation Results — Honest Report',
        hook: 'We implemented AI sales automation 90 days ago. Here are the honest results.',
        description: 'Transparent case study format showing real metrics and lessons learned.',
        hashtags: ['#CaseStudy', '#SalesResults', '#B2BSaaS'],
        imageUrl: 'https://images.unsplash.com/photo-1769596722541-40dedee6789d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `We implemented AI sales automation 90 days ago. Here are the honest results.

The good, the bad, and the surprisingly great.

📅 30-Day Mark:
— Setup was harder than expected (2 weeks of data cleaning required)
— First AI-scored leads surfaced — 70% accuracy on intent signals
— Team was skeptical. Honestly, fair.

📅 60-Day Mark:
— Response rates improved 28%
— Average sales cycle shortened by 12 days
— One rep booked 3× her usual monthly meetings
— Team moved from skeptical to cautiously optimistic

📅 90-Day Mark:
— Pipeline increased 156%
— CAC dropped 31%
— 4 enterprise deals closed that we would have missed entirely
— Team fully bought in — now can't imagine working without it

What we learned:
1. AI is only as good as your CRM data — clean it first
2. Human + AI beats AI alone every single time
3. Start with lead scoring before automating outreach
4. Trust the process for at least 60 days before judging ROI

Worth every day of the learning curve.

Happy to share the exact stack we used — just ask in the comments.`,
      },
      {
        id: '1-4',
        title: 'Human + AI: The Future of B2B Sales Collaboration',
        hook: "AI won't replace your sales team. But your competitor's AI team will.",
        description: 'Thought-provoking perspective on human-AI collaboration in modern sales.',
        hashtags: ['#FutureOfSales', '#HumanAI', '#SalesIntelligence'],
        imageUrl: 'https://images.unsplash.com/photo-1761195689615-9469b65dac01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `AI won't replace your sales team.

But your competitor's AI-augmented sales team absolutely will replace yours.

I keep hearing the same fear from sales leaders: "Will AI make my reps redundant?"

Wrong question.

The right question: "How do I make my best rep's performance the new baseline for my entire team?"

Here's what AI actually handles in modern sales:

🧠 Cognitive overload — sorting through 10,000 signals to surface the 50 that matter today
📝 First drafts — outreach, follow-ups, proposals — your rep refines and humanizes them
🔍 Pattern recognition — buying signals, churn risk, upsell triggers humans consistently miss
⏱️ 24/7 nurturing — keeping leads warm while your team is offline

What humans still own completely:
— The relationship
— The empathy  
— The creative negotiation
— The closing conversation

The best sales teams in 2026 look like this: AI does the research, humans do the connecting.

The reps winning right now aren't fighting AI. They're wielding it.

Which side are you on?`,
      },
      {
        id: '1-5',
        title: 'How We Doubled Demo Bookings with AI Personalization',
        hook: 'One change to our outreach doubled demo bookings in 47 days.',
        description: 'Practical tactical post on AI-personalized outreach strategies that work.',
        hashtags: ['#SalesHacks', '#PersonalizedOutreach', '#B2BMarketing'],
        imageUrl: 'https://images.unsplash.com/photo-1582384910893-0fcfbd14144f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `One change to our outreach strategy doubled our demo bookings in 47 days.

We stopped sending the same message to 500 people. We started sending 500 genuinely different, personalized messages.

Here's exactly how:

Step 1 — Feed AI your ICP data
Job title, industry, company size, recent LinkedIn activity, job postings, funding rounds, tech stack, competitor usage, growth signals.

Step 2 — Generate context-specific openers
Not: "Hi [FirstName], I'd love to share our product..."
But: "Saw TechCorp just hired 3 SDRs last month — perfect timing as you scale your outbound motion..."

Step 3 — Dynamic social proof matching
Match case studies to your prospect's exact situation. Same industry + same challenge + same stage = 4× response rate.

Step 4 — Behavior-triggered follow-ups
When they open your email AND visit your pricing page: contextual follow-up triggered within 4 minutes.

Results after 47 days:
📬 Response rate: 4.2% → 11.8%
📅 Demos booked: +124%
💰 Pipeline created: $2.3M additional ARR opportunity

This isn't mass personalization. This is true 1:1 at scale.

Want the exact prompts we use? Comment "prompts" below.`,
      },
    ],
  },
  {
    id: '2',
    title: 'LinkedIn Thought Leadership for B2B Revenue',
    platform: 'LinkedIn',
    description:
      'Executives leveraging LinkedIn thought leadership are generating 3× more inbound pipeline than cold outreach alone, making personal branding a top-tier revenue activity.',
    engagementPotential: 'High',
    hashtags: ['#LinkedInMarketing', '#ThoughtLeadership', '#PersonalBranding'],
    badge: 'Hot',
    dateAdded: 'Apr 17, 2026',
    postIdeas: [
      {
        id: '2-1',
        title: 'Why Your LinkedIn Profile Is Your Most Powerful Sales Asset',
        hook: "Your LinkedIn profile is either closing deals for you 24/7 — or costing you them.",
        description: 'Profile optimization post covering the key elements that turn visitors into leads.',
        hashtags: ['#LinkedInTips', '#PersonalBrand', '#B2BSales'],
        imageUrl: 'https://images.unsplash.com/photo-1764304472637-a51608cab6f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `Your LinkedIn profile is either closing deals for you 24/7 — or costing you them.

Most B2B professionals treat LinkedIn like a digital resume. The ones generating serious pipeline treat it like a landing page.

Here's what separates the two:

❌ Resume Profile:
"Experienced Marketing Manager with 8 years of experience in B2B SaaS..."

✅ Pipeline Profile:
"I help SaaS companies turn LinkedIn presence into $500K+ in annual pipeline — without paid ads."

The difference: one talks about you. The other talks about results you create for others.

5 profile elements that generate leads:

1. Headline — Lead with the transformation you deliver, not your title
2. Banner — Treat it as a billboard for your value proposition
3. About section — Tell a story that ends with a clear next step
4. Featured section — Showcase proof: case studies, results, testimonials
5. Content cadence — Post 3× per week with insights your buyers actually need

The people coming to your profile are evaluating you. Give them reasons to reach out.

What's the first thing you'd change on your profile today?`,
      },
      {
        id: '2-2',
        title: 'The LinkedIn Content Formula That Gets B2B Decision-Makers Responding',
        hook: 'I analyzed 200 high-performing B2B LinkedIn posts. They all follow the same pattern.',
        description: 'Research-backed content formula for writing posts that attract C-suite engagement.',
        hashtags: ['#ContentStrategy', '#LinkedInContent', '#B2BMarketing'],
        imageUrl: 'https://images.unsplash.com/photo-1769596722541-40dedee6789d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `I analyzed 200 high-performing B2B LinkedIn posts. They all follow the same pattern.

Here's the formula — steal it:

Line 1: A bold, specific claim or counterintuitive statement
Line 2: (blank — forces the "see more" click)
Lines 3-5: Quick context that validates the hook
Lines 6-15: The substance — numbered list, story beats, or data
Final lines: Call to action + conversation starter

Why this works:
LinkedIn's algorithm rewards dwell time and comments. This structure hooks people, delivers value, and drives engagement — the three things the algorithm rewards most.

The posts that perform worst?
— Long paragraphs with no white space
— Posts that start with "I'm excited to announce..."
— Pure self-promotion without insight

The posts that perform best?
— Specific > generic every time
— Honest > polished every time  
— Practical > theoretical every time

The B2B buyers you want to reach are drowning in content. Give them something worth stopping their scroll.

Save this post for your next content session.`,
      },
      {
        id: '2-3',
        title: 'From 200 to 15,000 LinkedIn Followers: What Actually Worked',
        hook: "I grew my LinkedIn from 200 to 15,000 followers in 8 months. Here's what I'd do differently.",
        description: 'Growth story with actionable lessons and honest reflection on the LinkedIn journey.',
        hashtags: ['#LinkedInGrowth', '#AudienceBuilding', '#ContentCreator'],
        imageUrl: 'https://images.unsplash.com/photo-1758691736483-5f600b509962?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `I grew my LinkedIn from 200 to 15,000 followers in 8 months.

Here's what I'd do differently if I started today:

What I wasted time on:
❌ Perfectly designed graphics (plain text performs better 80% of the time)
❌ Posting every day (3× per week outperforms 7× with less burnout)
❌ Chasing viral moments (consistent value beats occasional virality)

What actually drove growth:
✅ Commenting first — 30 minutes of genuine comments before posting
✅ Niche specificity — I stopped trying to speak to everyone
✅ Document posts — PDF carousels get 3× average reach
✅ Tagging only when relevant — not as a growth hack
✅ Responding to every comment for the first hour after posting

The biggest unlock?
Treating LinkedIn like a community, not a broadcast channel.

The creators growing fastest right now aren't the ones with the biggest marketing budgets. They're the ones showing up consistently with genuine insight.

You don't need 15,000 followers to generate pipeline. You need 500 of the right ones.

What's your biggest LinkedIn growth challenge right now?`,
      },
      {
        id: '2-4',
        title: 'How I Generated $180K in Pipeline from One LinkedIn Post',
        hook: "One LinkedIn post. $180K in pipeline. Here's the breakdown.",
        description: 'Reverse-engineering a viral B2B post to show exactly what elements drove results.',
        hashtags: ['#LinkedInROI', '#ContentMarketing', '#B2BRevenue'],
        imageUrl: 'https://images.unsplash.com/photo-1761195689615-9469b65dac01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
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
— 2 more still in pipeline

The variables that drove it:
1. The hook hit a specific pain point everyone privately feels
2. I shared a counterintuitive framework, not a listicle
3. I ended with a question that invited sharing their experience
4. I responded to every comment within 2 hours

The biggest lesson: one well-crafted post that genuinely helps people will outperform 30 average posts every time.

Stop posting to post. Start posting to genuinely shift someone's thinking.

What's the best piece of business content you've seen on LinkedIn this week?`,
      },
      {
        id: '2-5',
        title: 'The B2B Thought Leadership Playbook for 2026',
        hook: 'Most B2B thought leadership is indistinguishable noise. Here\'s how to be the signal.',
        description: 'Strategic playbook for building genuine thought leadership that generates measurable ROI.',
        hashtags: ['#ThoughtLeadership', '#B2BStrategy', '#ContentROI'],
        imageUrl: 'https://images.unsplash.com/photo-1582384910893-0fcfbd14144f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `Most B2B thought leadership is indistinguishable noise. Here's how to be the signal.

The problem: Everyone's a thought leader now. Most aren't leading anywhere.

The standard playbook:
"5 reasons why [obvious thing] matters"
"Excited to share that we just [company milestone]..."
"Hot take: customers are important"

The actual playbook that works in 2026:

1. Have a specific, defensible point of view
Not: "AI is changing sales"
But: "AI is making SDRs obsolete except in $1M+ ACV deals — here's the data"

2. Share what you've learned from failure, not just success
Vulnerability creates connection. Connection creates trust. Trust creates pipeline.

3. Document your process in real time
The journey beats the destination every time on LinkedIn.

4. Engage with commenters as deeply as you create
The algorithm rewards conversations, not broadcasts.

5. Measure thought leadership like a sales channel
MQLs attributed, pipeline sourced, deals influenced. If you can't measure it, you can't improve it.

The executives I know generating $1M+ in LinkedIn pipeline don't have the biggest followings. They have the most trusted voices in their specific niche.

What's your niche? Own it completely.`,
      },
    ],
  },
  {
    id: '3',
    title: 'Instagram Reels for B2B Brand Awareness',
    platform: 'Instagram',
    description:
      'Short-form video content on Instagram is driving 4× more B2B brand awareness than static posts, with Reels reaching audiences outside existing follower bases organically.',
    engagementPotential: 'Medium',
    hashtags: ['#InstagramB2B', '#ReelsStrategy', '#BrandAwareness'],
    badge: 'New',
    dateAdded: 'Apr 16, 2026',
    postIdeas: [
      {
        id: '3-1',
        title: 'Behind the Scenes: A Day in Our Remote B2B Team',
        hook: 'What does a $2M ARR remote team actually look like day-to-day?',
        description: 'BTS content showing authentic work culture that resonates with B2B audiences.',
        hashtags: ['#RemoteWork', '#BehindTheScenes', '#StartupLife'],
        imageUrl: 'https://images.unsplash.com/photo-1582384910893-0fcfbd14144f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `What does a $2M ARR remote team actually look like day-to-day?

Not the polished version. The real one.

6:30 AM — Async standup in Slack. Half the team is still asleep in different time zones.

8:00 AM — Deep work block. No meetings. This is where product actually gets built.

10:00 AM — Customer discovery call. The best product insights come from listening, not building.

12:00 PM — Lunch solo (remote perks). Reading, not scrolling.

1:00 PM — Weekly strategy sync. 30 minutes max. If it can't fit in 30 minutes, it's not ready.

3:00 PM — Content creation block. Yes, the CEO writes posts too.

5:00 PM — Hard stop. We respect work boundaries fiercely.

The secret to our remote culture:
— Overly document everything
— Default to async, not sync
— Celebrate wins loudly
— Address problems immediately

We're not perfect. But we're honest about what's working and what isn't.

Remote isn't a perk. For us, it's a competitive advantage.

What does your remote work day look like?`,
      },
      {
        id: '3-2',
        title: '3 Instagram Formats That Actually Work for B2B',
        hook: 'B2B brands keep using Instagram wrong. Here are the 3 formats that actually convert.',
        description: 'Tactical breakdown of Instagram content types that drive B2B business results.',
        hashtags: ['#InstagramMarketing', '#B2BContent', '#SocialMediaStrategy'],
        imageUrl: 'https://images.unsplash.com/photo-1769596722541-40dedee6789d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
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

Instagram rewards entertainment + education + authenticity.
Lead with all three.

Which format resonates most with your audience?`,
      },
      {
        id: '3-3',
        title: 'How We Use Instagram Stories to Qualify Leads',
        hook: "Instagram Stories aren't just for consumer brands — here's our B2B lead qualification system.",
        description: 'Innovative use of Stories features (polls, questions, links) for B2B lead capture.',
        hashtags: ['#InstagramStories', '#LeadQualification', '#B2BMarketing'],
        imageUrl: 'https://images.unsplash.com/photo-1761195689615-9469b65dac01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `Instagram Stories aren't just for consumer brands.

Here's our entire B2B lead qualification system built inside Stories.

Week 1 — Awareness Stories:
Industry stats → "Did you know 73% of B2B buyers research on LinkedIn before buying?"
Poll: "Do you have a documented content strategy?" Yes / No / Working on it

Week 2 — Education Stories:
Mini tutorials → "3 steps to your first LinkedIn campaign"
Question box → "What's your biggest content challenge right now?"

Week 3 — Social Proof Stories:
Client results → "Sarah's team went from 12 to 47 qualified leads per month"
Swipe up → Case study download (email capture)

Week 4 — Conversion Stories:
Specific offer → "Grab a free content audit for your LinkedIn profile"
Link sticker → Booking page

The leads who book after this 4-week sequence?
90% of them close. Because they've already self-qualified through content.

The key insight: Stories create intimacy. Intimacy creates trust. Trust accelerates buying decisions.

Your Instagram audience is already scrolling. Give them a reason to stop — and a pathway to work with you.`,
      },
      {
        id: '3-4',
        title: 'B2B Visual Content That Actually Stops the Scroll',
        hook: 'Your B2B Instagram content is getting scrolled past. Here\'s why — and how to fix it.',
        description: 'Design and content principles for creating thumb-stopping B2B visual content.',
        hashtags: ['#VisualContent', '#ContentDesign', '#InstagramStrategy'],
        imageUrl: 'https://images.unsplash.com/photo-1764304472637-a51608cab6f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `Your B2B Instagram content is getting scrolled past.

I know because I was making the same mistakes.

The scroll-stopping formula we discovered after 90 days of testing:

Color principle:
Your brand palette is forgettable. One bold accent color used consistently is memorable. We went from 6 brand colors to 2 — engagement doubled.

Typography rule:
If someone can't read your key message in 1.5 seconds, they won't. Make your headline massive. Everything else is supporting detail.

The pattern interrupt:
The #1 way to stop a scroll: show something unexpected in the first frame.
— An honest failure
— A surprising stat presented in an unexpected way
— A candid behind-the-scenes moment

The hook equation:
Specific person + specific problem + unexpected solution = clicks
"How a $2M SaaS company generates leads from Instagram without paid ads" beats "Social media tips for B2B" every time.

Image style that converts:
Real photos > stock photos always
People > products always
Action > posed every time

We tested 180+ post designs over 90 days. These patterns held consistently across our audience.

What's your current engagement rate on Instagram? I'll tell you exactly what to change.`,
      },
      {
        id: '3-5',
        title: 'From 0 to 10K Instagram Followers as a B2B Company',
        hook: "We grew our B2B company's Instagram to 10K followers in 6 months without paid ads.",
        description: 'Growth playbook specifically designed for B2B brands building Instagram presence organically.',
        hashtags: ['#InstagramGrowth', '#B2BGrowth', '#OrganicMarketing'],
        imageUrl: 'https://images.unsplash.com/photo-1758691736483-5f600b509962?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `We grew our B2B company's Instagram to 10,000 followers in 6 months without spending a dollar on ads.

Here's the complete playbook:

Month 1 — Foundation (0 → 850 followers):
— Defined one content pillar: "Real B2B growth stories"
— Posted 4× per week: Mon/Wed/Fri/Sun
— Engaged 45 minutes daily with target accounts
— Result: 850 followers, low engagement rate

Month 2 — Refinement (850 → 2,200):
— Dropped posting frequency to 3× per week
— Added Reels to content mix (first one got 12K views)
— Collaborated with 3 complementary brands
— Result: 2,200 followers, engagement rate jumped to 4.8%

Month 3-4 — Acceleration (2,200 → 6,800):
— Launched weekly Instagram Live Q&As
— Started featuring customer stories with permission
— Every post ended with a genuine question
— Result: 6,800 followers, first inbound lead from Instagram

Month 5-6 — Scale (6,800 → 10,000+):
— Repurposed top-performing posts into Reels
— Built email list via Instagram Stories exclusively
— Introduced educational carousel series
— Result: 10,000+ followers, 23 qualified leads in 6 months

Total cost: $0 in ads. ~4 hours per week.

The investment that paid off? Being genuinely helpful instead of promotional.`,
      },
    ],
  },
  {
    id: '4',
    title: 'Twitter/X Threads for B2B Authority Building',
    platform: 'Twitter',
    description:
      'Long-form Twitter threads from industry experts are generating 10× more engagement than standard tweets, establishing author authority and driving substantial website traffic.',
    engagementPotential: 'Medium',
    hashtags: ['#TwitterThreads', '#B2BAuthority', '#ContentStrategy'],
    badge: 'New',
    dateAdded: 'Apr 15, 2026',
    postIdeas: [
      {
        id: '4-1',
        title: 'The Thread Formula That Built a 50K B2B Following',
        hook: "I wrote 1 thread per week for 12 months. Here's what I learned.",
        description: 'Systematic breakdown of Twitter/X thread writing that compounds audience and authority.',
        hashtags: ['#TwitterGrowth', '#ThreadWriting', '#B2BMarketing'],
        imageUrl: 'https://images.unsplash.com/photo-1769596722541-40dedee6789d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `I wrote 1 thread per week for 12 months.

Here's what I learned about what actually builds B2B authority on X:

Week 1-4 (The Slow Start):
— Average engagement: 12 likes per thread
— Impressions per thread: ~400
— Feeling: "Is anyone even reading this?"
The lesson: Consistency when it's NOT working is what separates the top 1%.

Week 5-12 (The First Signal):
— One thread hit 2,400 impressions unexpectedly
— Topic: "Why I closed my biggest deal by almost walking away"
— Lesson: Vulnerability + specificity = outsized engagement

Week 13-30 (The Compound Effect):
— Previous threads started getting reshared as "evergreen" content
— Follower growth began compounding: +150/week → +300/week
— First inbound leads from X: 4 in one week

Week 31-52 (The Authority Tipping Point):
— Reached 48K followers
— Consistently 50K+ impressions per thread
— 12-18 qualified leads per month attributed to X

The formula I refined:
Tweet 1: Bold, specific claim with numbers
Tweets 2-7: Step-by-step breakdown with one insight per tweet
Tweet 8: The counterintuitive lesson
Tweet 9: The direct application
Tweet 10: CTA + question that invites responses

Consistency. Specificity. Genuine insight. That's the entire strategy.`,
      },
      {
        id: '4-2',
        title: 'My Exact Framework for Writing B2B Threads That Convert',
        hook: '10 tweets. 3 minutes to write. $45K deal closed from one thread.',
        description: 'Template-based approach to writing Twitter threads that drive B2B business results.',
        hashtags: ['#ContentCreation', '#TwitterMarketing', '#B2BRevenue'],
        imageUrl: 'https://images.unsplash.com/photo-1582384910893-0fcfbd14144f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `10 tweets. 3 minutes to read. $45K deal closed from one thread.

Here's my exact writing framework:

🔥 Tweet 1 — The Irresistible Hook:
Formula: [Specific number] + [counterintuitive claim] + [who it's for]
"57% of B2B sales calls fail in the first 90 seconds — and most reps don't know why."

📖 Tweets 2-3 — Context & Credibility:
Why should anyone believe you? Share your credentials naturally.
"After analyzing 3,000 sales calls across 8 industries, we found..."

⚡ Tweets 4-7 — The Core Framework:
One numbered insight per tweet. Short paragraphs. White space.
Each tweet must stand alone AND connect to the whole.

😮 Tweet 8 — The Counterintuitive Lesson:
This is the tweet that gets bookmarked.
"The reps with the highest close rates speak 43% less than average reps."

🎯 Tweet 9 — The Practical Application:
Turn insight into action. Make it so clear that anyone can implement tomorrow.

💬 Tweet 10 — The CTA:
Question that invites sharing their experience.
"What's the most surprising thing you've learned from listening to your own sales calls?"

The thread that generated $45K: 3,400 impressions → 67 profile visits → 12 DMs → 2 demos → 1 deal.

Not every thread converts. But every thread builds the platform that eventually does.`,
      },
      {
        id: '4-3',
        title: 'How to Repurpose One Thread Into 30 Days of Content',
        hook: 'Write once. Publish everywhere for 30 days. Here\'s the repurposing playbook.',
        description: 'Content multiplication strategy using one original thread as the source asset.',
        hashtags: ['#ContentRepurposing', '#ContentStrategy', '#MarketingEfficiency'],
        imageUrl: 'https://images.unsplash.com/photo-1764304472637-a51608cab6f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `Write once. Publish everywhere for 30 days.

Here's exactly how I turn one Twitter thread into a month of content:

The Source Asset:
One detailed Twitter thread — 10-15 tweets, ~800 words of original insight.

Day 1: Twitter — Post the original thread

Day 2: LinkedIn — Transform each tweet into a paragraph. One LinkedIn post.

Day 3: Instagram — Pull the most visual insight. Create carousel (6-8 slides).

Day 5: Email Newsletter — Expand with additional context and examples. 500-word piece.

Day 7: Blog Post — Full 1,200-word version with research and links.

Day 10: Instagram Reel — Summarize the core framework in 60 seconds.

Day 12: Podcast Episode/Audio — Record yourself walking through the framework.

Day 15: LinkedIn Carousel — Same content, visual slide format.

Day 20: Twitter — Reshare the best-performing tweet from the original thread.

Day 25: YouTube Short — If you have video capacity.

Day 30: Instagram Stories — The "one key takeaway" version.

One thread → 10+ pieces of content → 30 days of presence across 4 platforms.

The time investment: 3 hours for the original thread. 30-45 minutes per repurpose.

Total hours: ~10-12 hours for a month of high-quality content.

This is how solo founders compete with marketing teams of 10.`,
      },
      {
        id: '4-4',
        title: 'The Real Reason Most B2B Twitter Accounts Fail to Grow',
        hook: "Your B2B Twitter account isn't growing. Here's the honest reason why.",
        description: 'Honest diagnosis of common B2B Twitter failures with specific remedies for each.',
        hashtags: ['#TwitterStrategy', '#B2BMarketing', '#GrowthMindset'],
        imageUrl: 'https://images.unsplash.com/photo-1758691736483-5f600b509962?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `Your B2B Twitter account isn't growing. Here's the honest reason why.

(This isn't the reason you think it is)

Most B2B accounts blame:
❌ The algorithm
❌ The platform dying
❌ Not having enough time to post

The actual reasons:

Reason 1: You're writing for your board, not your buyer
"We're excited to announce our Series B funding of $12M..." — No one cares except your investors and competitors.

Reason 2: You're posting content, not starting conversations
Twitter rewards engagement, not broadcasting. Every post should end with a question or invite a reaction.

Reason 3: You're optimizing for vanity metrics
Impressions feel good. Conversations convert. A thread with 200 impressions and 15 real replies is worth more than one with 5,000 impressions and 3 likes.

Reason 4: You've never defined your audience precisely enough
"B2B professionals" is not an audience. "SaaS founders scaling from $1M to $5M ARR who struggle with outbound" is an audience.

Reason 5: You're not commenting enough
80% of your Twitter growth comes from comments on other accounts, not from your own posts.

The fix is simpler than you think:
Pick one specific person. Write every tweet as if they're your only reader. Be genuinely useful to that one person.

Watch what happens in 90 days.`,
      },
      {
        id: '4-5',
        title: 'Building Your B2B Brand Voice on Twitter in 90 Days',
        hook: 'Most B2B brands on Twitter sound exactly the same. Here\'s how to sound like no one else.',
        description: 'Brand voice development guide for B2B companies trying to stand out on Twitter/X.',
        hashtags: ['#BrandVoice', '#B2BBrand', '#TwitterMarketing'],
        imageUrl: 'https://images.unsplash.com/photo-1761195689615-9469b65dac01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `Most B2B brands on Twitter sound exactly the same.

Formal. Corporate. Generic. Safe.

Your audience is tuning it out in milliseconds.

The 90-day brand voice development process:

Days 1-30 — Voice Audit:
Read back your last 30 tweets. Circle the ones that feel most "you." Cross out the corporate-speak.
Notice: what topics excite you enough to write without overthinking?
Write 3 "voice words" that describe how you want to sound. Mine: Direct. Honest. Practical.

Days 31-60 — Voice Experiments:
Week 5: Write one controversial take per week (with data to back it)
Week 6: Share one personal failure that taught you a business lesson
Week 7: Try humor once (done well, humor is the fastest path to being remembered)
Week 8: Document a process in real-time as you're doing it

Days 61-90 — Voice Refinement:
Identify your 5 highest-engagement posts. What's the common thread?
Eliminate content types that underperform consistently.
Create a simple style guide for your voice: do this, not that.

The goal isn't to be the loudest voice. It's to be the most recognizable one.

By day 90, people should be able to identify your tweet without seeing your name.

What are your 3 brand voice words?`,
      },
    ],
  },
  {
    id: '5',
    title: 'Facebook Groups for B2B Community Building',
    platform: 'Facebook',
    description:
      'Private Facebook Groups are emerging as a high-trust environment for B2B communities, with 78% of group members reporting stronger brand affinity vs. public page followers.',
    engagementPotential: 'Medium',
    hashtags: ['#FacebookGroups', '#B2BCommunity', '#CommunityBuilding'],
    badge: null,
    dateAdded: 'Apr 15, 2026',
    postIdeas: [
      {
        id: '5-1',
        title: 'Why We Built a Private Facebook Group Instead of a Newsletter',
        hook: "We had 8,000 newsletter subscribers. We traded half of them for a Facebook Group. Best decision we made.",
        description: 'Community-first strategy explaining the shift from broadcast to conversation.',
        hashtags: ['#CommunityFirst', '#FacebookGroup', '#B2BMarketing'],
        imageUrl: 'https://images.unsplash.com/photo-1761195689615-9469b65dac01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `We had 8,000 newsletter subscribers. We traded half of them for a Facebook Group.

Best business decision we made last year. Here's why.

Newsletter reality:
— 22% open rate (industry average)
— 1.2% click rate
— 0 conversations between members
— One-way relationship only
— We spoke. They listened. (Sometimes.)

Facebook Group reality (after 90 days):
— 4,200 members (vs. 8,000 newsletter subscribers)
— 340 posts per month created by members
— 12 members have become paying customers
— 3 members have partnered with us formally
— We listen as much as we speak

The difference: a newsletter is a broadcast. A group is a community.

In a broadcast, you're the authority. In a community, your members become authorities. And peer trust is 4× stronger than brand trust.

Our group rules:
1. No promotional posts without value (3:1 value-to-promo ratio)
2. Every member question gets an answer within 24 hours
3. We highlight member wins publicly every Friday
4. Monthly virtual "hot seat" sessions where members get real-time feedback

We lost 3,800 subscribers. We gained a community that generates revenue every month.

What's your experience with community building?`,
      },
      {
        id: '5-2',
        title: 'The 5-Step Framework for a Thriving B2B Facebook Community',
        hook: '90% of B2B Facebook Groups go dormant within 3 months. Here\'s why — and how to avoid it.',
        description: 'Practical framework for creating and sustaining an engaged B2B Facebook community.',
        hashtags: ['#CommunityManagement', '#FacebookMarketing', '#B2BGrowth'],
        imageUrl: 'https://images.unsplash.com/photo-1769596722541-40dedee6789d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `90% of B2B Facebook Groups go dormant within 3 months.

Here's the 5-step framework that keeps ours active after 18 months:

Step 1: Clear, Specific Purpose
Not: "A community for marketers"
But: "A private group for B2B SaaS marketing leaders managing teams of 3-15 people"
Specificity attracts the right people and repels the wrong ones.

Step 2: The Founding Member Experience
Your first 50 members set the culture. Be extremely intentional about who joins first.
Give founding members a special role and recognition that lasts.

Step 3: Trigger Posts (3 types that never fail):
— "Unpopular opinion: [bold take]" — always gets responses
— "Quick poll: How do you handle [common challenge]?"
— "Win of the week — share what's working for you right now"

Step 4: The 80/20 Engagement Rule
80% of your posts should add pure value with zero ask.
20% can drive toward a business outcome.
Violate this ratio and watch your engagement collapse.

Step 5: Celebrate Members Loudly
The #1 driver of group engagement: public recognition of member wins.
Create a weekly ritual. Members will start sharing wins specifically to be featured.

The groups that survive aren't the biggest. They're the most genuinely useful to their specific members.

What's the hardest part of community building for you?`,
      },
      {
        id: '5-3',
        title: 'How Our Facebook Community Became Our Best Sales Channel',
        hook: 'Our Facebook Group generates more qualified leads than our paid ads. At zero ad spend.',
        description: 'Case study on converting community engagement into measurable business revenue.',
        hashtags: ['#CommunityROI', '#B2BSales', '#OrganicGrowth'],
        imageUrl: 'https://images.unsplash.com/photo-1758691736483-5f600b509962?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `Our Facebook Group generates more qualified leads than our paid ads. At zero ad spend.

Here's the honest breakdown of how that happens:

The community-to-customer journey:

Stage 1 — Value-First Membership (Months 1-3)
Member joins → we deliver value immediately → trust builds passively through consistent helpfulness.
No pitching. No conversion attempts. Just relentless value.

Stage 2 — Demonstrated Expertise (Ongoing)
We answer every question thoroughly. We share frameworks others don't give away freely.
Members start tagging us when they see relevant questions in OTHER groups.

Stage 3 — Natural Consideration (Organic)
Members who have a need that matches what we solve reach out privately.
They're pre-sold. They've watched us be helpful for months.
Close rate from community leads: 67%. From paid ads: 12%.

Stage 4 — Member Advocacy
Satisfied customers stay in the community. New potential customers see real users, not testimonials.
Peer reviews in the community outperform any marketing copy we've written.

The numbers (last quarter):
👥 2,847 active group members
💬 1,204 member-generated posts
🎯 47 qualified leads from community
✅ 31 deals closed ($287K ARR)

Total ad spend to generate this: $0.

Community is the highest-leverage sales channel that most B2B companies are ignoring.`,
      },
      {
        id: '5-4',
        title: 'Facebook Ads + Community: The B2B Combination That Works',
        hook: 'Facebook Ads for B2B are widely considered ineffective. We use them to grow our community. Here\'s how.',
        description: 'Strategic approach combining Facebook advertising with community building for B2B results.',
        hashtags: ['#FacebookAds', '#B2BAdvertising', '#CommunityGrowth'],
        imageUrl: 'https://images.unsplash.com/photo-1764304472637-a51608cab6f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `Facebook Ads for B2B are widely considered ineffective.

We spend $800/month on Facebook Ads specifically to grow our community. Here's the result:

The standard B2B Facebook Ads mistake:
Running ads to product pages or demo booking. Cold traffic to a sales page converts at <1% in B2B. You're burning money.

Our approach:
Running ads to join our private community. Warm community members convert at 67%.

The math:
$800/month ad spend
→ 180 new targeted community members/month
→ 12 qualified leads/month from community
→ 8 deals/month (67% close rate)
→ Average deal: $4,800/year
→ Monthly revenue from channel: $38,400
→ ROI: 4,700%

The ad targeting:
— Job titles: Marketing Directors, CMOs, VPs of Marketing
— Company size: 50-500 employees
— Interests: B2B marketing tools they're likely using
— Lookalike audience of our best customers

The ad creative:
Not: "Sign up for our software"
But: "Join 3,000 B2B marketing leaders sharing what's actually working in 2026"

The value proposition: access to peers, not access to a product.

Ads that grow community. Community that grows revenue. 

The sequence matters enormously.`,
      },
      {
        id: '5-5',
        title: 'Running B2B Virtual Events Through Facebook Groups',
        hook: "We ran 12 virtual events through our Facebook Group last year. Here's what we learned.",
        description: 'Playbook for hosting high-value virtual events that deepen community engagement and convert.',
        hashtags: ['#VirtualEvents', '#B2BEvents', '#FacebookLive'],
        imageUrl: 'https://images.unsplash.com/photo-1582384910893-0fcfbd14144f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `We ran 12 virtual events through our Facebook Group last year.

Here's what worked, what failed, and what we'd do again.

Event formats we tested:

Format 1: "Hot Seat" Sessions (Best Performer)
One member brings their biggest marketing challenge. 
Group + host give live feedback for 45 minutes.
Average attendance: 180 members
Average NPS: 9.2
Deals influenced: 7/year

Format 2: Expert Q&A (Good Performer)
External expert shares insight for 20 minutes, then open Q&A.
Average attendance: 140 members
Best: brought in clients to speak — converted 3 prospects in the audience

Format 3: Weekly "Wins and Challenges" (Sustainable)
15 minutes, every Friday, low energy.
Members share wins and ask for help with challenges.
Average attendance: 65 members
Great for culture, not conversions.

Format 4: "Behind-the-Numbers" (Surprise Hit)
We shared our actual business metrics and what drove them.
Radical transparency created massive trust.
One member became a $2K/month retainer client after this event.

What didn't work:
❌ Webinar-style presentations (too passive, community members want to participate)
❌ Events > 60 minutes (attendance drops 40% at the 45-minute mark)
❌ Promotional events disguised as education (members see through it immediately)

The format that works best: make the community member the hero of every event.`,
      },
    ],
  },
  {
    id: '6',
    title: 'Revenue Operations (RevOps) Best Practices',
    platform: 'LinkedIn',
    description:
      'RevOps is becoming the single most important function in high-growth B2B companies, aligning Sales, Marketing, and CS around unified data and processes.',
    engagementPotential: 'High',
    hashtags: ['#RevOps', '#RevenueOperations', '#B2BGrowth'],
    badge: 'Hot',
    dateAdded: 'Apr 14, 2026',
    postIdeas: [
      {
        id: '6-1',
        title: 'What RevOps Actually Is (And What It\'s Not)',
        hook: "Everyone's hiring for RevOps now. Most companies don't know what it actually means.",
        description: 'Educational post clarifying RevOps vs traditional ops roles with practical definition.',
        hashtags: ['#RevOps', '#SalesOps', '#B2BStrategy'],
        imageUrl: 'https://images.unsplash.com/photo-1758691736483-5f600b509962?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `Everyone's hiring for RevOps now. Most companies don't know what it actually means.

I've seen job descriptions asking for a "RevOps Manager" who can also do SDR outreach. That's not RevOps.

What RevOps is NOT:
❌ Sales Operations with a new title
❌ A catch-all role for "ops stuff"
❌ Just managing your CRM
❌ Reporting on metrics you already have

What RevOps actually IS:

RevOps is the function that aligns Sales, Marketing, and Customer Success around:
1. Unified data (single source of truth for revenue metrics)
2. Shared processes (handoff protocols, SLAs, feedback loops)
3. Integrated technology (your stack working together, not in silos)
4. Revenue forecasting (predicting outcomes, not just reporting them)

The result when done right:
— No more "Sales says one thing, Marketing measures another"
— No more leads falling through the Sales-to-CS handoff crack
— No more arguing about what a "qualified lead" actually means
— Revenue that's measurable, predictable, and improvable

The companies that win in B2B over the next 5 years will have world-class RevOps functions.

The ones that don't will wonder why their pipeline data never matches their actual revenue.

Is your company aligned around a single revenue number? Or do departments each have their own version?`,
      },
      {
        id: '6-2',
        title: 'Building Your First RevOps Function: A Step-by-Step Guide',
        hook: "You don't need a RevOps team to have RevOps. You need these 5 foundational elements.",
        description: 'Practical guide for small-to-medium B2B companies building revenue operations.',
        hashtags: ['#RevOpsStrategy', '#B2BOperations', '#SalesAlignment'],
        imageUrl: 'https://images.unsplash.com/photo-1769596722541-40dedee6789d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `You don't need a RevOps team to have RevOps. You need these 5 foundational elements.

Most companies think they need to hire a VP of RevOps before they can start. Wrong. Start with the foundation:

Foundation 1: One Unified CRM
Every revenue-generating team must live in one CRM.
Marketing, Sales, CS — all in the same system.
If you have 3 different tools that don't talk to each other, your revenue data is fiction.

Foundation 2: Agreed Definitions
What is an MQL? What makes a lead "Sales Qualified"? What does "Closed Won" mean?
Document these definitions. Get Sales, Marketing, and CS to sign off.
Every argument about pipeline data starts here.

Foundation 3: A Revenue Dashboard Everyone Trusts
One dashboard. Real-time data. Every department can see it.
When everyone's looking at the same numbers, alignment happens naturally.

Foundation 4: A Lead Handoff SLA
When Marketing passes a lead to Sales: what happens next? By when? What if they don't respond?
Document it. Measure it. Enforce it.

Foundation 5: A Monthly Revenue Review Ritual
Sales, Marketing, CS leaders in one room. One set of data.
What's working? What's not? What are we changing?

You can do all 5 of these with existing headcount.

The ROI of getting this right: companies with aligned RevOps functions grow 24% faster on average.

Which of these 5 is your biggest gap right now?`,
      },
      {
        id: '6-3',
        title: 'The RevOps Tech Stack That Pays for Itself',
        hook: 'Our RevOps tech stack costs $4,200/month and generates $89K/month in additional revenue.',
        description: 'Transparent breakdown of a high-ROI RevOps technology stack with attribution data.',
        hashtags: ['#TechStack', '#RevOpsTools', '#SalesTechnology'],
        imageUrl: 'https://images.unsplash.com/photo-1764304472637-a51608cab6f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `Our RevOps tech stack costs $4,200/month. It generates $89K/month in additional revenue.

Here's every tool, what it does, and the ROI we can attribute to it:

CRM: HubSpot ($1,200/month)
Function: Single source of truth for all revenue data
ROI: 23% reduction in time spent on reporting. Better data = better decisions.

Sales Engagement: Outreach ($800/month)
Function: Automated, personalized outreach sequences
ROI: SDRs book 3.4× more meetings with same headcount

Intent Data: Bombora ($600/month)
Function: Identifies accounts actively researching solutions
ROI: Win rate on intent-flagged accounts: 34% vs. 11% baseline

Revenue Intelligence: Gong ($900/month)
Function: Records and analyzes every sales call
ROI: Reduced onboarding time by 40%. Identified 3 losing patterns in our pitch.

BI Tool: Looker ($400/month)
Function: Real-time revenue dashboards all teams trust
ROI: Eliminated 8 hours/week of manual reporting

Data Enrichment: Clearbit ($300/month)
Function: Enriches lead data automatically
ROI: ICP match rate improved from 43% to 71%

Total: $4,200/month → $89,000/month in attributable revenue improvement.

The rule: every tool in your RevOps stack should have a clear ROI. If you can't measure it, you don't need it.

What's the single highest-ROI tool in your stack right now?`,
      },
      {
        id: '6-4',
        title: 'Why 73% of B2B Companies Have a Revenue Alignment Problem',
        hook: 'Sales blames Marketing. Marketing blames Sales. Meanwhile, your competition wins deals.',
        description: 'Root cause analysis of revenue misalignment with a practical alignment framework.',
        hashtags: ['#RevenueAlignment', '#SalesMarketing', '#B2BProblems'],
        imageUrl: 'https://images.unsplash.com/photo-1761195689615-9469b65dac01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `Sales blames Marketing. Marketing blames Sales. Customer Success is in its own world.

Meanwhile, your competition is aligned and winning deals you should be closing.

I've worked with 47 B2B companies on revenue alignment. The root cause is almost always the same:

The 5 alignment killers:

1. Different definitions of success
Sales measures closed revenue. Marketing measures MQLs. CS measures NPS.
Three departments, three incompatible scoreboards.

2. Different data sources
Sales trusts the CRM. Marketing trusts Google Analytics. CS trusts their own spreadsheets.
No one's wrong — they're just looking at different realities.

3. No SLA between Sales and Marketing
MQLs get passed over with zero agreed-upon response time.
"Hot leads" go cold in 2 days while a rep is focused on other deals.

4. The Attribution Argument
Marketing says they influenced 80% of deals.
Sales says marketing contributes 20% at most.
Both are measuring something real. Neither can prove it objectively.

5. Leadership that tolerates siloes
Revenue misalignment is ultimately a leadership problem.
If you're not actively rewarding collaboration, you're passively rewarding competition.

The companies I've seen fix this fastest: they created a shared revenue metric that every department is compensated on.

When everyone wins together, they stop protecting their own scorecard.

What's causing the most revenue misalignment in your organization?`,
      },
      {
        id: '6-5',
        title: 'RevOps vs. SalesOps vs. MarketingOps: The Definitive Breakdown',
        hook: 'Three "ops" roles. Most companies confuse them. Here\'s exactly what each does.',
        description: 'Clear comparison of the three operations functions with hiring and structure guidance.',
        hashtags: ['#SalesOps', '#MarketingOps', '#RevOps'],
        imageUrl: 'https://images.unsplash.com/photo-1582384910893-0fcfbd14144f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `Three "ops" roles. Most companies confuse them and wonder why revenue is misaligned.

Here's the definitive breakdown:

📊 SALES OPS
Scope: Everything inside the Sales function
Key responsibilities: CRM hygiene, territory planning, quota setting, commission calculation, sales process optimization
Reports to: VP of Sales
Best hire when: You have 5+ SDRs and the VP of Sales is drowning in process work
Tools: Salesforce/HubSpot, CPQ, commission software

📣 MARKETING OPS
Scope: Everything inside the Marketing function
Key responsibilities: Marketing automation, campaign analytics, database management, attribution modeling, tech stack management
Reports to: VP of Marketing or CMO
Best hire when: You're running more than 10 campaigns/quarter and losing track of what's working
Tools: Marketo/HubSpot, Google Analytics, Segment, data enrichment tools

🔗 REVENUE OPS (RevOps)
Scope: Alignment ACROSS Sales, Marketing, and Customer Success
Key responsibilities: Cross-functional reporting, go-to-market strategy, revenue forecasting, tech stack integration, process standardization
Reports to: CEO or CRO (never to Sales or Marketing alone)
Best hire when: You have Product-Market Fit and are scaling GTM beyond 20 employees
Tools: Every tool all three functions use + BI layer on top

Which do you need first?
— $0-2M ARR: Sales Ops
— $2-10M ARR: Sales Ops + Marketing Ops
— $10M+ ARR: All three, with RevOps as the integrating layer

What stage are you at?`,
      },
    ],
  },
  {
    id: '7',
    title: 'Product-Led Growth for B2B SaaS',
    platform: 'LinkedIn',
    description:
      'PLG strategies are helping B2B SaaS companies reduce CAC by 67% while achieving 3× faster expansion revenue compared to sales-led counterparts.',
    engagementPotential: 'High',
    hashtags: ['#PLG', '#ProductLedGrowth', '#B2BSaaS'],
    badge: null,
    dateAdded: 'Apr 13, 2026',
    postIdeas: [
      {
        id: '7-1',
        title: 'Product-Led Growth Is Not a Feature — It\'s a Business Model',
        hook: "Most companies add a free tier and call it PLG. That's not PLG. Here's the difference.",
        description: 'Educational post clarifying the PLG philosophy vs. tactical freemium implementation.',
        hashtags: ['#PLGStrategy', '#SaaSGrowth', '#GrowthModel'],
        imageUrl: 'https://images.unsplash.com/photo-1764304472637-a51608cab6f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `Most companies add a free tier and call it PLG. That's not Product-Led Growth. Here's the actual difference.

The most common PLG mistake I see:
Company adds a "Freemium" plan → conversion rate stays flat → CEO says "PLG doesn't work for us."

What they actually did: Made their existing product free for some users.
What PLG actually is: Re-architecting your entire business around the product delivering value before asking for payment.

The 5 principles of true PLG:

1. Value Before Friction
Users experience meaningful value in their first session. Before any form. Before any sales call.

2. Viral Loops Built Into the Core Product
Using the product creates a mechanism to bring in new users naturally. (Slack invites, Calendly links, Figma share buttons)

3. Usage as the Sales Signal
Your product tells sales when a user is ready to buy. Usage patterns replace qualification calls.

4. Expansion Built Into the Architecture
As teams grow and use cases expand, revenue naturally increases with zero sales involvement.

5. Community as Moat
Users help each other. Your best customers become your best salespeople.

The outcome: Calendly scaled to 10M users with a team of 50. Figma sold to Adobe for $20B without an enterprise sales team until late in their growth.

PLG isn't a pricing model. It's a philosophy about how value gets created and distributed.

Is your product truly designed to sell itself?`,
      },
      {
        id: '7-2',
        title: 'Our PLG Metrics Framework: What We Track and Why',
        hook: "If you're not tracking these 7 PLG metrics, you're flying blind.",
        description: 'Metrics playbook for B2B SaaS companies implementing product-led growth strategies.',
        hashtags: ['#PLGMetrics', '#SaaSMetrics', '#ProductAnalytics'],
        imageUrl: 'https://images.unsplash.com/photo-1769596722541-40dedee6789d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `If you're not tracking these 7 PLG metrics, you're flying blind.

Most SaaS companies track vanity metrics (signups, MAU) instead of the metrics that predict revenue. Here's what actually matters:

1. Time to Value (TTV)
How long until a new user experiences the "aha moment"?
Target: < 5 minutes for simple products, < 2 sessions for complex ones.
Why it matters: Every minute of delay before value = lost users.

2. Product Qualified Accounts (PQAs)
Free accounts showing patterns that predict conversion.
Your specific signals will vary, but common ones: 3+ sessions, 2+ features used, team member invited.
Why it matters: Tells sales exactly which free users are ready to buy.

3. Expansion Revenue Rate
% of existing customer revenue that expands without sales involvement.
Target: >20% of total revenue coming from expansion.
Why it matters: Expansion with no CAC = the most efficient revenue in SaaS.

4. Virality Coefficient (K-factor)
How many new users does each existing user bring in?
Target: >0.3 for meaningful viral growth.
Why it matters: The difference between linear and exponential growth.

5. Feature Adoption Rate
% of users using your core "sticky" features within 30 days.
Why it matters: Feature adoption predicts retention better than any survey.

6. Free-to-Paid Conversion Rate
% of free users converting to paid within 90 days.
Benchmark varies by category, but <2% suggests a product or packaging problem.

7. PQL Conversion Rate
% of Product Qualified Leads converting to paid.
Target: >30% (vs. <5% for marketing-qualified leads).

Track these weekly. Act on the trends monthly. Build your product roadmap around improving them quarterly.`,
      },
      {
        id: '7-3',
        title: 'How We Reduced CAC by 67% with Product-Led Growth',
        hook: "We cut our customer acquisition cost by 67% in 8 months. Here's the PLG playbook we used.",
        description: 'Detailed case study on implementing PLG motions that dramatically reduced acquisition costs.',
        hashtags: ['#CAC', '#CustomerAcquisition', '#PLGPlaybook'],
        imageUrl: 'https://images.unsplash.com/photo-1758691736483-5f600b509962?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `We cut our Customer Acquisition Cost by 67% in 8 months.

The before state: $2,400 CAC. Sales-led. Every lead needed a discovery call.

The after state: $790 CAC. PLG-assisted. 62% of customers never talk to sales before buying.

Here's exactly what we changed:

Change 1: Free tier redesign (Month 1-2)
Old: Trial limited by time (14 days)
New: Trial limited by usage (50 operations, not 14 days)
Impact: Trial-to-paid conversion +47% (users focus on value, not clock)

Change 2: In-product onboarding (Month 2-3)
Built interactive onboarding checklist inside the product.
Guided users to the exact 3 features that correlate with conversion.
Impact: Activation rate improved from 31% to 68%

Change 3: Product Qualified Lead detection (Month 3-4)
Built a PQL score based on usage patterns.
When PQL score triggers, sales gets a Slack notification — not an email.
Impact: Sales response time to hot leads dropped from 4.2 hours to 11 minutes

Change 4: Removed forced demo requirement (Month 4)
Previously: every enterprise trial required a demo booking.
New: demo optional, self-serve upgrade always available.
Impact: Enterprise conversion rate unchanged. CAC for SMB dropped 80%.

Change 5: Viral loop engineering (Month 5-8)
Built collaboration features that require teammates to create accounts.
Impact: 34% of new signups now come from existing user invitations

Total impact after 8 months:
CAC: $2,400 → $790
Sales cycle: 47 days → 23 days
Monthly new customers: +134%
Sales team size: unchanged

PLG isn't magic. It's engineering your product to sell itself.`,
      },
      {
        id: '7-4',
        title: 'The PLG + Sales-Led Hybrid: How to Combine Both Motions',
        hook: 'Pure PLG vs. Pure Sales-Led is a false choice. The best SaaS companies use both.',
        description: 'Strategic guide for combining PLG and SLG motions for maximum revenue growth.',
        hashtags: ['#PLGSalesLed', '#HybridGrowth', '#SaaSStrategy'],
        imageUrl: 'https://images.unsplash.com/query/relavant&w=800',
        content: `Pure PLG vs. Pure Sales-Led is a false choice.

The fastest-growing B2B SaaS companies use both motions simultaneously — just for different segments.

The hybrid model that works:

Self-Serve Lane (PLG):
Customers: SMB, individual users, teams < 10
Revenue: $0-$500/month
Journey: Discover → Sign up → Activate → Convert (no human touch)
Goal: High volume, low CAC, viral growth engine

Sales-Assisted Lane (PLG + Human):
Customers: Mid-market teams
Revenue: $500-$5,000/month
Journey: PQL triggers → Sales reaches out → Assist with conversion
Goal: Expand SMB accounts, accelerate enterprise consideration

Enterprise Lane (Sales-Led):
Customers: 500+ employee companies
Revenue: $5,000+/month
Journey: Marketing generated → Sales-qualified → Full enterprise cycle
Goal: Large contracts, strategic accounts, partnerships

Why it works:
— PLG generates volume and data that identifies your best customers
— Sales focuses exclusively on highest-value opportunities
— Everyone wins: buyers get self-service option, enterprise gets white glove

The mistake: applying enterprise sales motion to SMB leads.
The fix: let product qualify them first. Sales only touches what's worth their time.

Companies running this model: HubSpot, Notion, Figma, Calendly, Zoom.

What's your current go-to-market motion?`,
      },
      {
        id: '7-5',
        title: 'Building PLG Viral Loops That Actually Work',
        hook: "Most SaaS 'viral loops' are built to annoy users, not delight them. Here's the difference.",
        description: 'Design principles for creating viral growth mechanisms that feel natural and valuable.',
        hashtags: ['#ViralGrowth', '#ProductDesign', '#GrowthHacking'],
        imageUrl: 'https://images.unsplash.com/photo-1761195689615-9469b65dac01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `Most SaaS "viral loops" are built to annoy users, not delight them.

Here's the test: Does your viral mechanism deliver value to the person receiving it?
If yes: it's a good viral loop.
If no: it's spam in disguise.

The viral loops that genuinely work in B2B:

The Collaboration Invite (Figma, Notion, Slack):
Using the product requires inviting teammates.
Value to recipient: access to something their colleague is already using.
Conversion to paid: high, because context is already established.

The Shareable Output (Calendly, Loom, Canva):
Using the product creates an artifact that's shared externally.
Every Calendly scheduling link is a product demo.
Value to recipient: a genuinely useful scheduling experience.

The Public Portfolio (Webflow, Behance, Dribbble):
Creating with the product builds a public portfolio.
Every published site is a lead generation asset.
"Made with [product]" at the bottom = thousands of impressions per day.

The Network Effect (LinkedIn, Superhuman):
Product gets better as more people in your network use it.
Value to each new user increases with network density.

The Template/Resource Share (HubSpot, Airtable):
Sharing a template requires the recipient to create an account.
Value to recipient: a ready-to-use resource.
Friction is justified by genuine value delivered.

Notice what all of these have in common: the person being "converted" is being helped, not sold to.

The viral loop that works is the one where your current users become genuinely excited to share because they know their friends will thank them.

What's your natural viral loop?`,
      },
    ],
  },
  {
    id: '8',
    title: 'B2B Video Marketing on Instagram & LinkedIn',
    platform: 'Instagram',
    description:
      'Short-form video is now the highest-reach organic format across LinkedIn and Instagram, with B2B video posts receiving 5× the engagement of static content.',
    engagementPotential: 'Medium',
    hashtags: ['#B2BVideo', '#VideoMarketing', '#LinkedInVideo'],
    badge: 'New',
    dateAdded: 'Apr 12, 2026',
    postIdeas: [
      {
        id: '8-1',
        title: 'Why Every B2B Founder Should Be on Camera in 2026',
        hook: "Your competitors are hiding behind logos. You should be on camera. Here's why.",
        description: 'Compelling case for personal video presence as a B2B competitive advantage.',
        hashtags: ['#FounderBrand', '#B2BVideo', '#PersonalMarketing'],
        imageUrl: 'https://images.unsplash.com/photo-1769596722541-40dedee6789d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `Your competitors are hiding behind logos and stock photos. You should be on camera. Here's why this matters in 2026:

Stat 1: People buy from people.
B2B buyers are 5× more likely to engage with a founder's personal video than a brand video.
Same message, different face — dramatically different results.

Stat 2: Trust is now the primary buying currency.
In a world of AI-generated everything, authenticity is scarce. Your face is unfakeable.

Stat 3: Algorithms favor video creators.
LinkedIn and Instagram both reward video with 3-5× organic reach vs. text or images.

The most common objection I hear: "I'm not comfortable on camera."

Here's what I tell founders:
You don't need to be a polished presenter. You need to be a genuine expert. Those are completely different skills.

The formula that works even for "non-camera people":
— 60-90 second videos maximum
— One specific insight per video
— Phone camera, good light, no production
— Start mid-sentence (skip the "hey guys" intro)
— End with one clear question

The founders winning right now are the ones building trust at scale through video.

You already have the expertise. The camera just requires 60 seconds of courage.

What's holding you back from creating more video content?`,
      },
      {
        id: '8-2',
        title: 'The 60-Second B2B Video Formula That Gets Engagement',
        hook: '60 seconds. One insight. This is the exact formula for B2B video content that converts.',
        description: 'Step-by-step framework for creating high-engagement short-form B2B video content.',
        hashtags: ['#VideoStrategy', '#ShortFormVideo', '#ContentFormula'],
        imageUrl: 'https://images.unsplash.com/photo-1582384910893-0fcfbd14144f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `60 seconds. One insight. Here's the exact formula I've used to generate 2M+ views on B2B video content.

Second 1-5: The Pattern Interrupt Hook
Say something that makes them stop scrolling.
Not: "Hey everyone, today I want to talk about..."
But: "Most sales strategies fail for one reason — and it's not what you think."

Second 5-15: The Context
Why should they keep watching? Give them 10 seconds of credibility.
"After working with 200+ B2B sales teams, I've noticed..."

Second 15-45: The Core Insight
The actual value. One concept, explained clearly.
Use the "explain it to a smart 12-year-old" test.
No jargon. Clear language. Specific examples.

Second 45-55: The Counterintuitive Angle
This is what makes video shareable.
"The thing most people get wrong about this is..."

Second 55-60: The CTA
One clear ask. Not three. One.
"Try this this week and let me know what happens in the comments."

Production checklist (this is all you need):
✅ Phone camera (rear camera, not selfie)
✅ Natural window light (face the window, don't stand in front of it)
✅ Quiet room or basic noise reduction
✅ Captions (85% of video is watched without sound on LinkedIn)
✅ Square or vertical format (9:16 for Instagram, 1:1 for LinkedIn)

No studio. No editor. No excuses.

Just you, your expertise, and 60 seconds.`,
      },
      {
        id: '8-3',
        title: 'How Video Content Shortened Our B2B Sales Cycle by 3 Weeks',
        hook: 'Our average sales cycle was 67 days. Video content cut it to 43 days. Here\'s how.',
        description: 'Case study on using video content to pre-sell prospects and accelerate deal velocity.',
        hashtags: ['#SalesCycle', '#VideoSelling', '#B2BCase Study'],
        imageUrl: 'https://images.unsplash.com/photo-1758691736483-5f600b509962?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `Our average sales cycle was 67 days. Video content cut it to 43 days.

Here's exactly how video content is doing the selling before sales even shows up.

The old journey (67 days average):
Day 1: Initial outreach
Day 3: First response
Day 10: Discovery call
Day 20: Demo
Day 35: Proposal
Day 50: Negotiation
Day 67: Close

The friction: every call started at zero. Prospects didn't know us, our approach, or our results.

The new journey with video content (43 days average):
Weeks before Day 1: Prospect has seen 3-8 of our videos. They know our voice, philosophy, and results.
Day 1: Outreach references specific video they engaged with
Day 2: Response (they already know who we are — open rate: 68% vs. 31%)
Day 7: Discovery call (this is actually a "let's get started" conversation)
Day 20: Proposal
Day 35: Close

The video content that accelerated this most:
1. "Day in the life" videos showing how we work
2. Client results videos (specific, numbered outcomes)
3. "Common mistake" videos that directly addressed their pains
4. Behind-the-scenes of our process

The key insight: video creates parasocial trust at scale.
Prospects feel like they know you before they've ever met you.
And trust is the only thing that shortens a sales cycle.

What does your current sales cycle look like?`,
      },
      {
        id: '8-4',
        title: 'The B2B Video Content Calendar That Generates Consistent Pipeline',
        hook: "Posting random videos isn't a strategy. Here's the video content calendar that generates predictable pipeline.",
        description: 'Structured monthly video content plan designed to move prospects through the B2B funnel.',
        hashtags: ['#ContentCalendar', '#VideoPlanning', '#B2BPipeline'],
        imageUrl: 'https://images.unsplash.com/photo-1764304472637-a51608cab6f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `Posting random videos isn't a strategy. Here's the video content calendar that generates predictable pipeline.

The framework: Map video content to buyer journey stages.

AWARENESS VIDEOS (70% of content):
Goal: Reach people who don't know you exist
Topics: Industry trends, counterintuitive takes, common mistakes
Format: Short (30-60 seconds), highly shareable, no product mention
Cadence: 3× per week

CONSIDERATION VIDEOS (20% of content):
Goal: Educate people who know their problem but not your solution
Topics: Frameworks, how-to content, case studies (without mentioning your product directly)
Format: Medium (60-90 seconds), tactical and specific
Cadence: 1-2× per week

DECISION VIDEOS (10% of content):
Goal: Convert people who are actively evaluating solutions
Topics: Product demos, client results, objection-handling content
Format: Can be longer (2-3 minutes), detailed and specific
Cadence: 1-2× per month

The content matrix (monthly):
Week 1: Awareness (M/W/F) + Consideration (Tue) + Awareness (Sat)
Week 2: Same pattern
Week 3: Awareness (M/W/F) + Consideration (Tue) + Decision (Sat)
Week 4: Awareness (M/W/F) + Consideration (Tue) + Review & optimize

Total: 16-20 videos per month
Time required: 6-8 hours of creation, 2 hours of scheduling

The magic: Awareness videos generate reach → Consideration videos capture interest → Decision videos convert.

The pipeline practically builds itself when these three layers are working simultaneously.

What video content stage is most missing from your current strategy?`,
      },
      {
        id: '8-5',
        title: 'LinkedIn vs. Instagram for B2B Video: Which Platform Wins?',
        hook: 'LinkedIn or Instagram for B2B video? After testing both for 12 months, here\'s the data.',
        description: 'Data-backed comparison of LinkedIn and Instagram video performance for B2B audiences.',
        hashtags: ['#LinkedInvideo', '#InstagramVideo', '#B2BComparison'],
        imageUrl: 'https://images.unsplash.com/photo-1761195689615-9469b65dac01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        content: `LinkedIn or Instagram for B2B video? I tested both platforms with the same content for 12 months. Here's the honest data.

THE LINKEDIN VIDEO RESULTS:

Average views per video: 4,200
Average engagement rate: 6.8%
Best-performing video: 47,000 views (AI sales automation topic)
Lead quality: Very high — every view is a professional
Lead volume per month: 8-12 qualified leads from video
Content lifespan: 48-72 hours peak performance

THE INSTAGRAM REELS RESULTS:

Average views per video: 11,800
Average engagement rate: 4.2%
Best-performing video: 340,000 views (remote work topic)
Lead quality: Mixed — B2B mixed with B2C
Lead volume per month: 4-7 qualified leads from video (despite more views)
Content lifespan: 7-14 days peak performance

VERDICT:

LinkedIn wins for: Quality, conversion, CAC, deal size
Instagram wins for: Reach, brand awareness, top-of-funnel volume

My recommendation:
Create video natively for LinkedIn (professional context, professional language).
Repurpose the best LinkedIn videos to Instagram Reels (same content, naturally performs).

You don't have to choose. But if I had to pick one platform with limited time: LinkedIn wins for B2B revenue.

Every hour of LinkedIn video content creation generates more revenue for me than any other platform.

What platform has worked best for your B2B content?`,
      },
    ],
  },
];

// ─── Calendar Mock Data (7–10 rows) ───────────────────────────────────────────
export interface CalendarEntry {
  id: string;
  topicTitle: string;
  platform: 'LinkedIn' | 'Instagram' | 'Twitter' | 'Facebook';
  scheduledDate: string;
  status: 'Scheduled' | 'Draft' | 'Published';
}

export const mockCalendar: CalendarEntry[] = [
  { id: 'c1', topicTitle: 'AI in B2B Sales — Thought Leadership Post', platform: 'LinkedIn', scheduledDate: 'Apr 28, 2026', status: 'Scheduled' },
  { id: 'c2', topicTitle: 'Instagram Reels Strategy for B2B Brands', platform: 'Instagram', scheduledDate: 'Apr 29, 2026', status: 'Draft' },
  { id: 'c3', topicTitle: 'Revenue Operations Best Practices Guide', platform: 'LinkedIn', scheduledDate: 'Apr 30, 2026', status: 'Scheduled' },
  { id: 'c4', topicTitle: 'Twitter Thread: 10 Growth Tactics for SaaS', platform: 'Twitter', scheduledDate: 'May 1, 2026', status: 'Scheduled' },
  { id: 'c5', topicTitle: 'Facebook Community Building for B2B Founders', platform: 'Facebook', scheduledDate: 'May 2, 2026', status: 'Draft' },
  { id: 'c6', topicTitle: 'PLG vs Sales-Led Growth: Data Analysis', platform: 'LinkedIn', scheduledDate: 'May 3, 2026', status: 'Scheduled' },
  { id: 'c7', topicTitle: 'B2B Video Content Strategy for Q2 2026', platform: 'Instagram', scheduledDate: 'May 4, 2026', status: 'Draft' },
  { id: 'c8', topicTitle: 'How We Generated $180K from One LinkedIn Post', platform: 'LinkedIn', scheduledDate: 'May 5, 2026', status: 'Published' },
  { id: 'c9', topicTitle: 'Q1 AI Automation Results — Transparent Review', platform: 'Twitter', scheduledDate: 'May 6, 2026', status: 'Published' },
  { id: 'c10', topicTitle: 'Building Your RevOps Tech Stack in 2026', platform: 'LinkedIn', scheduledDate: 'May 7, 2026', status: 'Scheduled' },
];

// ─── Recent Activity Mock Data ─────────────────────────────────────────────────
export interface ActivityPost {
  id: string;
  title: string;
  platform: 'LinkedIn' | 'Instagram' | 'Twitter' | 'Facebook';
  publishedDate: string;
  reach: number;
  impressions: number;
  engagementRate: number;
  status: 'Published' | 'Failed' | 'Pending';
  body: string;
  imageUrl?: string;
}

export const mockActivity: ActivityPost[] = [
  { id: 'a1', title: '5 Ways AI Is Transforming B2B Sales in 2026', platform: 'LinkedIn', publishedDate: 'Apr 19, 2026', reach: 4200, impressions: 11300, engagementRate: 6.8, status: 'Published', body: 'Are you still manually qualifying leads in 2026? Sales teams using AI-powered automation are closing deals 40% faster...', imageUrl: 'https://images.unsplash.com/photo-1764304472637-a51608cab6f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400' },
  { id: 'a2', title: 'Instagram Reels for B2B Brand Awareness', platform: 'Instagram', publishedDate: 'Apr 18, 2026', reach: 8700, impressions: 22400, engagementRate: 4.1, status: 'Published', body: 'Short-form video is now the highest-reach organic format across LinkedIn and Instagram...', imageUrl: 'https://images.unsplash.com/photo-1769596722541-40dedee6789d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400' },
  { id: 'a3', title: 'The Real Cost of Manual Lead Qualification', platform: 'LinkedIn', publishedDate: 'Apr 17, 2026', reach: 2100, impressions: 5800, engagementRate: 5.3, status: 'Published', body: 'Your sales team is wasting 63% of their time on leads that will never close...', imageUrl: 'https://images.unsplash.com/photo-1758691736483-5f600b509962?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400' },
  { id: 'a4', title: 'Twitter Thread: PLG vs Sales-Led Growth', platform: 'Twitter', publishedDate: 'Apr 16, 2026', reach: 3400, impressions: 9200, engagementRate: 1.8, status: 'Published', body: 'Pure PLG vs. Pure Sales-Led is a false choice. The best SaaS companies use both motions simultaneously...', imageUrl: 'https://images.unsplash.com/photo-1761195689615-9469b65dac01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400' },
  { id: 'a5', title: 'Building a B2B Facebook Community in 2026', platform: 'Facebook', publishedDate: 'Apr 15, 2026', reach: 890, impressions: 2400, engagementRate: 3.2, status: 'Published', body: 'Private Facebook Groups are emerging as a high-trust environment for B2B communities...', imageUrl: 'https://images.unsplash.com/photo-1582384910893-0fcfbd14144f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400' },
  { id: 'a6', title: 'RevOps Best Practices for 2026 SaaS Teams', platform: 'LinkedIn', publishedDate: 'Apr 14, 2026', reach: 5100, impressions: 13700, engagementRate: 7.2, status: 'Published', body: 'RevOps is becoming the single most important function in high-growth B2B companies...', imageUrl: 'https://images.unsplash.com/photo-1764304472637-a51608cab6f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400' },
  { id: 'a7', title: 'How We Doubled Demo Bookings with AI Personalization', platform: 'LinkedIn', publishedDate: 'Apr 13, 2026', reach: 3800, impressions: 9600, engagementRate: 5.9, status: 'Published', body: 'One change to our outreach strategy doubled our demo bookings in 47 days...', imageUrl: 'https://images.unsplash.com/photo-1769596722541-40dedee6789d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400' },
  { id: 'a8', title: 'Instagram Stories for B2B Lead Qualification', platform: 'Instagram', publishedDate: 'Apr 12, 2026', reach: 1200, impressions: 3100, engagementRate: 2.1, status: 'Failed', body: 'Instagram Stories are an underutilized B2B lead qualification channel...', imageUrl: 'https://images.unsplash.com/photo-1758691736483-5f600b509962?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400' },
  { id: 'a9', title: 'The PLG Metrics Framework: 7 KPIs to Track', platform: 'LinkedIn', publishedDate: 'Apr 11, 2026', reach: 4600, impressions: 11800, engagementRate: 6.1, status: 'Published', body: 'If you are not tracking these 7 PLG metrics, you are flying blind...', imageUrl: 'https://images.unsplash.com/photo-1761195689615-9469b65dac01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400' },
  { id: 'a10', title: 'B2B Video Content on LinkedIn vs Instagram', platform: 'Instagram', publishedDate: 'Apr 10, 2026', reach: 6200, impressions: 16400, engagementRate: 4.8, status: 'Published', body: 'I tested LinkedIn video vs Instagram Reels with the same B2B content for 12 months...', imageUrl: 'https://images.unsplash.com/photo-1582384910893-0fcfbd14144f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400' },
  { id: 'a11', title: 'From 0 to 10K Instagram Followers as a B2B Company', platform: 'Instagram', publishedDate: 'Apr 9, 2026', reach: 7800, impressions: 19200, engagementRate: 5.4, status: 'Published', body: 'We grew our B2B company Instagram to 10,000 followers in 6 months without ad spend...', imageUrl: 'https://images.unsplash.com/photo-1764304472637-a51608cab6f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400' },
  { id: 'a12', title: 'Q2 Social Media Strategy Planning Post', platform: 'Twitter', publishedDate: 'Apr 8, 2026', reach: 0, impressions: 0, engagementRate: 0, status: 'Pending', body: 'Planning our Q2 social strategy — AI-first, community-led, with clear revenue attribution...', imageUrl: 'https://images.unsplash.com/photo-1769596722541-40dedee6789d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400' },
];
