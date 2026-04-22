import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Sidebar } from './components/Sidebar';
import { StrategicNudge } from './components/StrategicNudge';
import { Dashboard } from './pages/Dashboard';
import { TrendingTopics } from './pages/TrendingTopics';
import { ContentStudio } from './pages/ContentStudio';
import { ContentCalendar } from './pages/ContentCalendar';
import { RecentActivity } from './pages/RecentActivity';

export default function App() {
  return (
    <BrowserRouter>
      <div className="size-full flex bg-gradient-to-br from-purple-50/30 via-white to-pink-50/30 font-['Plus_Jakarta_Sans',sans-serif] overflow-hidden">
        {/* Background Mesh */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-200/20 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-pink-200/20 rounded-full blur-[150px]" />
        </div>

        <Sidebar />

        <main className="flex-1 overflow-y-auto relative z-10">
          <div className="max-w-7xl mx-auto p-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/trending-topics" element={<TrendingTopics />} />
              <Route path="/content-studio" element={<ContentStudio />} />
              <Route path="/content-calendar" element={<ContentCalendar />} />
              <Route path="/recent-activity" element={<RecentActivity />} />
            </Routes>
          </div>
        </main>

        <StrategicNudge />
        <Toaster position="top-right" richColors />
      </div>
    </BrowserRouter>
  );
}
