You are building the frontend dashboard for "Posts Fusion" — an AI-powered B2B social media 
content automation platform. The platform automates the entire pipeline from trend discovery → 
AI content generation → visual creation → social media publishing & scheduling.

The target users are B2B professionals, consultants, and small agencies who want to convert 
social media activity into booked revenue without spending hours on manual research and content 
creation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TECH STACK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Framework        : React.js (Vite)
Routing          : React Router DOM v6
State Management : Zustand (global) + React Query (server state / async data)
Styling          : Tailwind CSS + shadcn/ui component library
UI Components    : Radix UI primitives (Dialog, DropdownMenu, Tooltip, Popover)
Icons            : Lucide React
Charts           : Recharts (for analytics cards and reach stats)
Carousel         : Embla Carousel (for Content Studio post idea carousel)
Calendar/Date    : React Day Picker or date-fns
Scheduling UI    : FullCalendar React (for Content Calendar table view)
Drag & Drop      : @dnd-kit/core (for rescheduling calendar items)
Animations       : Framer Motion (for card transitions, modal appears, skeleton loaders)
HTTP Client      : Axios with React Query
Auth (OAuth)     : OAuth 2.0 flow via popup window (for LinkedIn, Instagram, Twitter, Facebook)
Image Download   : file-saver or native anchor download trick
Toast/Alerts     : react-hot-toast or Sonner
Form Handling    : React Hook Form + Zod (for any form validation)
Linting          : ESLint + Prettier

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
GLOBAL LAYOUT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The app has a fixed left sidebar and a main content area on the right.

Sidebar contains navigation links to 5 main routes:
1. Dashboard          → /dashboard
2. Trending Topics    → /trending-topics
3. Content Studio     → /content-studio
4. Content Calendar   → /content-calendar
5. Recent Activity    → /recent-activity

The sidebar must show the Posts Fusion logo/brand at the top, nav links with icons, 
and a user profile section at the bottom.
Active route must be visually highlighted in the sidebar.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ROUTE 1 — DASHBOARD (/dashboard)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: The home screen giving the user an overview of their account activity.

SECTION 1 — Top Filter Bar:
- A filter/dropdown component (e.g., "Last 7 Days", "Last 30 Days", "Last 3 Months", 
  "All Time") positioned at the top right of the page.
- When filter changes, all 3 analytics cards update their numbers accordingly (treat as 
  mock/static data with conditional rendering for now).

SECTION 2 — 3 Analytics Cards (displayed in a horizontal row):
Card A — "Total Posts"
  - Shows total number of posts created/generated
  - Icon: FileText or BarChart icon
  - Number is large and bold; small subtitle text below
Card B — "Pending Posts"
  - Shows posts generated but not yet published/scheduled
  - Icon: Clock or Hourglass icon
Card C — "Total Topics"
  - Shows the total number of trending topics the user has interacted with
  - Icon: TrendingUp or Hash icon
All 3 cards must have consistent styling (border, shadow, padding, icon color accent).

SECTION 3 — Trending Topics Table:
- Section heading: "Trending Topics"
- A clean table with columns: #, Topic Title, Platform, Date Added, Actions
- The Topic Title in every row MUST be a clickable link/button that redirects the user 
  to /trending-topics and highlights or scrolls to that topic.
- Limit the table to showing the top 6-8 most recent trending topics.
- Add a small platform badge/chip per row (LinkedIn, Instagram, Twitter, Facebook) 
  with platform-specific colors.
- Visually indicate if a topic is "Hot" or "New" with a small badge.

SECTION 4 — Quick Actions:
- Section heading: "Quick Actions"
- Two prominent buttons side by side:
  Button 1: "Create New Post" → navigates to /content-studio
  Button 2: "Content Calendar" → navigates to /content-calendar
- Buttons should be styled differently (one solid, one outlined) to indicate primary 
  and secondary actions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ROUTE 2 — TRENDING TOPICS (/trending-topics)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Displays AI-discovered trending topics across social platforms so the user 
can pick one to generate content around.

LAYOUT:
- Page title: "Trending Topics" with a brief subtitle like 
  "AI-monitored trends across your connected platforms"
- A grid of maximum 8 cards (2 columns on tablet, 4 columns on desktop)

TREND CARD STRUCTURE (each card must include):
- Platform badge at top (LinkedIn / Instagram / Facebook / Twitter) with platform 
  color (LinkedIn = #0A66C2, Instagram = gradient pink-purple, Twitter/X = black, 
  Facebook = #1877F2)
- Topic title (bold, 1-2 lines)
- A short AI-generated description of why this topic is trending (2-3 lines max)
- Engagement potential indicator (e.g., "High", "Medium" shown as a colored dot + label)
- Tags/hashtags related to the trend (2-3 small chip elements)
- "Explore Topic" button at bottom of card

CARD CLICK BEHAVIOR:
- Clicking anywhere on the card OR the "Explore Topic" button opens a slide-over 
  panel or a full-page view.
- This view shows up to 5 post ideas related to the selected trend.
- Each post idea is shown as a compact card with:
  - Post idea title/hook (1 line, bold)
  - Brief description of the post angle (2-3 lines)
  - A "Pick with AI" button
- Clicking "Pick with AI" on any post idea:
  - Stores the selected topic + post idea in global state (Zustand)
  - Redirects the user to /content-studio with that data pre-loaded

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ROUTE 3 — CONTENT STUDIO (/content-studio)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: The core AI content generation workspace. Users select a post idea and get 
fully generated post copy + AI-generated visuals, then share or schedule to social media.

LAYOUT: Full-width page with a horizontal carousel at the center.

CAROUSEL:
- Uses Embla Carousel (or similar)
- Contains up to 5 cards (post ideas); user swipes/navigates between them
- Each card is large (full viewport height minus header/padding), split into 2 columns:

LEFT HALF — AI Image Generation Panel:
  - Displays an AI-generated image relevant to the post topic
  - Below the image: 
    - "Download Image" button (triggers file download of the image)
    - "Enhance Image" button (re-triggers image generation with a refined prompt, 
      shows a loading spinner while generating)
  - Images should have a subtle border and shadow to look like a rendered canvas

RIGHT HALF — Post Content Panel:
  - AI-generated post body text (paragraph format, 150-300 words)
  - Below the text:
    - Hashtags section: label "Hashtags" + a row of clickable hashtag chips 
      (e.g., #B2BMarketing, #LinkedInTips)
  - Platform Selection Dropdown:
    - Label: "Post to:"
    - Multi-select or single-select dropdown with options: LinkedIn, Instagram, 
      Twitter/X, Facebook
    - Each option shows the platform icon + name

CARD-LEVEL ACTION BUTTONS:
  Top right corner of each card:
  - "Copy" button: copies the full post text + hashtags to clipboard, shows 
    a toast "Copied to clipboard!"
  
  Bottom right corner of each card:
  - "Share & Schedule" button (primary CTA):
    - If the selected platform is connected via OAuth → proceeds to share/schedule flow
    - If NOT connected → opens a modal/popup: 
      Title: "Connect Your Account"
      Body: "You haven't connected your [Platform] account yet. Connect now to 
      share directly from Posts Fusion."
      Buttons: "Connect [Platform]" (triggers OAuth popup) + "Cancel"
  
  Top left or bottom left of each card:
  - "Delete" button (icon only, trash icon): removes this post idea card from 
    the carousel with a smooth Framer Motion exit animation.

IMPORTANT: If user arrives from /trending-topics via "Pick with AI", the carousel 
must auto-populate with the pre-selected topic's post ideas. If user arrives via 
"Create New Post" from Dashboard, show a default state with a topic search or 
placeholder cards with a prompt to first select a trending topic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ROUTE 4 — CONTENT CALENDAR (/content-calendar)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: A structured scheduling view showing upcoming posts related to a trending 
topic the user is pursuing, with the ability to reschedule or delete entries.

LAYOUT: Page with a table (not a calendar grid — a data table format).

TABLE COLUMNS:
  # | Topic Title | Platform | Scheduled Date | Status | Actions

DETAILS:
- Topic Title: short text (e.g., "AI in B2B Sales — Thought Leadership Post")
- Platform: badge showing LinkedIn / Instagram / Twitter / Facebook
- Scheduled Date: formatted date (e.g., "Apr 28, 2026")
- Status: "Scheduled", "Draft", "Published" — shown as colored status pills
  (Scheduled = blue, Draft = grey, Published = green)
- Actions column has two icon buttons per row:
  - Reschedule button (Calendar icon): opens a date picker popover/modal to 
    change the scheduled date of that post
  - Delete button (Trash icon): removes the post from the table with a 
    confirmation dialog before deletion

The table must support at least 7-10 rows of mock/placeholder data representing 
a full week's content plan around a single trending topic.

Add a "Add to Calendar" or "+ Schedule New Post" button at the top right of the 
page that navigates to /content-studio.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ROUTE 5 — RECENT ACTIVITY (/recent-activity)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Displays a history of the user's published content and their performance 
metrics on each platform.

LAYOUT: Full-width table with summary stats at top.

SUMMARY ROW (above table):
- 3 small stat chips: "Total Published: 24", "Avg. Reach: 1,240", 
  "Top Platform: LinkedIn"

TABLE COLUMNS:
  # | Post Title | Platform | Published Date | Reach | Impressions | Engagement Rate | Status

DETAILS:
- Post Title: clickable (opens a preview modal with the full post content + image)
- Platform: platform badge with icon
- Published Date: relative ("3 days ago") or absolute ("Apr 19, 2026")
- Reach: number (e.g., "1,450")
- Impressions: number (e.g., "3,200")  
- Engagement Rate: shown as a percentage with a small bar or color indicator 
  (e.g., "4.2%" in green if above average, red if below)
- Status: "Published" (green), "Failed" (red), "Pending" (yellow)

Add pagination or infinite scroll if rows exceed 10.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DESIGN SYSTEM & UI GUIDELINES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Color Palette:
- Primary Brand Color  : #6C3BFF (deep violet-purple)
- Accent Color         : #A78BFA (soft purple)
- Background (dark)    : #0F0F1A or #0D0D17
- Surface/Card         : #1A1A2E or #16213E
- Border               : #2A2A45
- Text Primary         : #F1F1F3
- Text Secondary       : #9191A4
- Success              : #22C55E
- Warning              : #F59E0B
- Danger               : #EF4444

Typography:
- Font: Inter (Google Fonts) or system font stack
- Headings: font-semibold or font-bold, larger sizes
- Body: font-normal, text-sm or text-base

Component Styling:
- Cards: rounded-xl, subtle border, slight box shadow, dark surface background
- Buttons: rounded-lg, clear hover states, loading states with spinner
- Tables: striped or hover-highlighted rows, sticky header
- Badges/Pills: rounded-full, compact padding, platform-specific or status-specific colors
- Modals: backdrop blur, centered, animated entrance with Framer Motion
- Sidebar: fixed, 240px wide, dark background, icon + label nav items, 
  active state = purple highlight

Skeleton Loaders:
- Every data-fetching section must show skeleton placeholders while loading 
  (use Tailwind animate-pulse or a skeleton library)

Responsiveness:
- Desktop first, but must be usable on tablet
- Sidebar collapses to icon-only on medium screens
- Cards stack to single column on smaller screens

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MOCK DATA & STATE NOTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Since this is a frontend-only build (no backend yet):
- Use static mock data files (e.g., mockTrends.js, mockPosts.js, mockActivity.js) 
  with realistic placeholder content.
- Simulate async loading with a 1-1.5 second delay using setTimeout + useState 
  loading pattern or React Query with mock fetchers.
- Use Zustand to store: selected topic, selected post idea, connected social platforms 
  (mock connected/disconnected states), and filter state.
- OAuth connections can be simulated: clicking "Connect [Platform]" sets a flag in 
  Zustand state (isConnected: true) and shows a "Connected ✓" state in the UI.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PRODUCT CONTEXT (for AI to understand the niche)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Posts Fusion is a B2B SaaS platform for professionals, consultants, and small 
marketing agencies. Its mission is to automate the entire social media content 
pipeline — from discovering what's trending on LinkedIn, Instagram, Twitter, and 
Facebook, to generating AI-written posts + AI-generated images, to scheduling and 
publishing directly to platforms via OAuth, and finally tracking the reach and 
performance of published content.

The product serves users who:
- Lack time to research content ideas daily
- Want professional-quality posts without hiring a copywriter
- Need to stay relevant with trending industry conversations
- Want to convert social media visibility into actual business leads and meetings

The UI should feel like a premium SaaS product — think Linear, Notion, or Framer's 
aesthetic — clean, modern, dark-themed, with purposeful use of color and animation.
Do not make it look generic. Every screen should feel intentional and polished.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DELIVERABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Generate the complete React.js frontend for all 5 dashboard routes described above.
- Fully functional routing using React Router DOM v6
- All pages wired with mock data and simulated loading states
- Sidebar with active link tracking
- All interactive elements working (modals, popovers, toasts, carousel navigation, 
  date picker, delete confirmations)
- Zustand store set up for global state (selected topic, connected platforms, filter)
- No backend or API calls required — all data from mock files
- Code should be clean, component-based, and production-ready

Start with the folder/file structure first, then build component by component.