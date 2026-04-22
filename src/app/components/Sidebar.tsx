import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  TrendingUp,
  Sparkles,
  CalendarDays,
  Activity,
  ChevronLeft,
  ChevronRight,
  Zap,
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  path: string;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { id: 'trending-topics', label: 'Trending Topics', icon: TrendingUp, path: '/trending-topics' },
  { id: 'content-studio', label: 'Content Studio', icon: Sparkles, path: '/content-studio' },
  { id: 'content-calendar', label: 'Content Calendar', icon: CalendarDays, path: '/content-calendar' },
  { id: 'recent-activity', label: 'Recent Activity', icon: Activity, path: '/recent-activity' },
];

export function Sidebar() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/' || location.pathname === '/dashboard';
    return location.pathname === path;
  };

  return (
    <div
      className={`relative h-full bg-white border-r border-purple-100 flex flex-col flex-shrink-0 transition-all duration-300 shadow-sm ${
        collapsed ? 'w-[68px]' : 'w-64'
      }`}
    >
      {/* Logo */}
      <div className={`p-5 border-b border-purple-100 flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
          <Zap className="w-4 h-4 text-white" />
        </div>
        {!collapsed && (
          <div>
            <h1 className="text-base font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent leading-none">
              Posts Fusion
            </h1>
            <p className="text-[10px] text-gray-400 mt-0.5">AI Revenue Engine</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <Link
              key={item.id}
              to={item.path}
              title={collapsed ? item.label : undefined}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group relative ${
                active
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg shadow-purple-200/50'
                  : 'hover:bg-purple-50'
              } ${collapsed ? 'justify-center' : ''}`}
            >
              <Icon
                className={`w-5 h-5 flex-shrink-0 ${active ? 'text-white' : 'text-gray-500 group-hover:text-purple-600'}`}
              />
              {!collapsed && (
                <span
                  className={`text-sm truncate ${active ? 'text-white font-semibold' : 'text-gray-700 group-hover:text-gray-900'}`}
                >
                  {item.label}
                </span>
              )}
              {/* Active indicator dot when collapsed */}
              {collapsed && active && (
                <span className="absolute right-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white opacity-80" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className={`p-3 border-t border-purple-100 ${collapsed ? 'flex justify-center' : ''}`}>
        <div className={`flex items-center gap-3 p-2.5 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 ${collapsed ? 'justify-center' : ''}`}>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-bold text-white">AT</span>
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">Alex Thompson</p>
              <p className="text-xs text-purple-600 font-medium">Premium Plan</p>
            </div>
          )}
        </div>
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border border-purple-200 shadow-md flex items-center justify-center hover:bg-purple-50 transition-colors z-10"
      >
        {collapsed ? (
          <ChevronRight className="w-3 h-3 text-purple-600" />
        ) : (
          <ChevronLeft className="w-3 h-3 text-purple-600" />
        )}
      </button>
    </div>
  );
}
