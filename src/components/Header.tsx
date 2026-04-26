import { useState, useRef, useEffect } from 'react';
import { Search, Bell, LogOut, ChevronDown, Check, Trash2, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTaskStore } from '../store/useTaskStore';
import { motion, AnimatePresence } from 'framer-motion';

export function Header() {
  const { user, logout } = useAuth();
  const { notifications, markNotificationAsRead, clearNotifications } = useTaskStore();
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="h-20 bg-surface border-b border-border flex items-center justify-between px-8 z-40 w-full transition-colors duration-300">
      <div className="flex items-center gap-6 flex-1 max-w-3xl">
        {/* Workspace Switcher */}
        <div className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg cursor-pointer transition-colors border border-transparent hover:border-border">
          <div className="w-8 h-8 rounded-lg bg-indigo-500 text-white flex items-center justify-center font-bold text-sm shadow-sm">
            TF
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-bold text-gray-900 dark:text-white">TaskFlow</p>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-500 ml-1" />
        </div>

        {/* Global Search */}
        <div className="relative w-full max-w-md hidden sm:block group">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="w-4 h-4 text-gray-400 group-hover:text-primary transition-colors" />
          </div>
          <input
            type="text"
            placeholder="Search or jump to..."
            className="w-full pl-9 pr-4 py-2 bg-gray-100 dark:bg-gray-800 border-transparent focus:bg-white dark:focus:bg-gray-900 border focus:border-primary rounded-lg outline-none transition-all duration-200 text-sm shadow-inner"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 ml-8">
        <div className="relative" ref={notificationRef}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full border-2 border-surface flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-2 w-80 bg-surface border border-border rounded-2xl shadow-2xl overflow-hidden z-50"
              >
                <div className="p-4 border-b border-border flex items-center justify-between bg-gray-50/50 dark:bg-gray-800/50">
                  <h3 className="font-bold text-gray-900 dark:text-white">Notifications</h3>
                  <button 
                    onClick={clearNotifications}
                    className="text-xs text-primary hover:text-primary-hover font-medium flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" /> Clear all
                  </button>
                </div>
                <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                  {notifications.length > 0 ? (
                    notifications.map((n) => (
                      <div 
                        key={n.id}
                        className={`p-4 border-b border-border last:border-0 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer relative group ${!n.isRead ? 'bg-primary/5' : ''}`}
                        onClick={() => markNotificationAsRead(n.id)}
                      >
                        {!n.isRead && (
                          <div className="absolute left-1 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-full" />
                        )}
                        <div className="flex justify-between items-start mb-1">
                          <h4 className={`text-sm font-bold ${!n.isRead ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                            {n.title}
                          </h4>
                          <span className="text-[10px] text-gray-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                          {n.message}
                        </p>
                        {!n.isRead && (
                          <button 
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 bg-white dark:bg-gray-700 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={(e) => {
                              e.stopPropagation();
                              markNotificationAsRead(n.id);
                            }}
                          >
                            <Check className="w-3 h-3 text-primary" />
                          </button>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="p-8 text-center">
                      <Bell className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">No new notifications</p>
                    </div>
                  )}
                </div>
                <div className="p-3 bg-gray-50/50 dark:bg-gray-800/50 text-center border-t border-border">
                  <button className="text-xs font-bold text-gray-500 hover:text-primary transition-colors">
                    View all updates
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="h-8 w-px bg-border mx-2"></div>

        <div className="flex items-center gap-3 group relative cursor-pointer">
          <div className="text-right hidden md:block">
            <p className="text-sm font-semibold leading-none mb-1 group-hover:text-primary transition-colors">
              {user?.name || 'Guest'}
            </p>
            <p className="text-xs text-gray-500 leading-none">{user?.role || 'User'}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center text-white font-bold shadow-md transform group-hover:scale-105 transition-transform">
            {user?.name?.substring(0, 2).toUpperCase() || 'U'}
          </div>

          <div className="absolute right-0 top-full mt-2 w-48 bg-surface rounded-xl shadow-lg border border-border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-1">
            <button
              onClick={logout}
              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" /> Sign out
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
