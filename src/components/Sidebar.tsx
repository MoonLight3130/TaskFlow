import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Calendar, 
  Users, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  Target
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface NavItemProps {
  to: string;
  icon: React.ElementType;
  label: string;
  isExpanded: boolean;
}

function NavItem({ to, icon: Icon, label, isExpanded }: NavItemProps) {
  return (
    <NavLink 
      to={to} 
      className={({ isActive }) => twMerge(
        clsx(
          "flex items-center p-3 my-1 rounded-xl cursor-pointer transition-all duration-200 group",
          isActive 
            ? "bg-primary/10 text-primary" 
            : "text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
        )
      )}
    >
      {({ isActive }) => (
        <>
          <Icon className={clsx("w-6 h-6 flex-shrink-0 transition-colors", isActive ? "text-primary" : "group-hover:text-gray-900 dark:group-hover:text-gray-100")} />
          <AnimatePresence>
            {isExpanded && (
              <motion.span 
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="ml-4 font-medium whitespace-nowrap overflow-hidden"
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </>
      )}
    </NavLink>
  );
}

export function Sidebar() {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <motion.aside 
      animate={{ width: isExpanded ? 260 : 80 }}
      className="relative flex flex-col h-screen bg-surface border-r border-border shadow-sm z-20"
    >
      <div className="flex items-center justify-between p-5 h-20 border-b border-border">
        <div className="flex items-center overflow-hidden">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center flex-shrink-0 shadow-lg">
            <Target className="w-6 h-6 text-white" />
          </div>
          <AnimatePresence>
            {isExpanded && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="ml-3 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-500 whitespace-nowrap"
              >
                TaskFlow
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="absolute -right-4 top-24 w-8 h-8 bg-surface border border-border rounded-full flex items-center justify-center text-gray-500 hover:text-primary hover:border-primary transition-colors z-30 shadow-sm"
      >
        {isExpanded ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      </button>

      <div className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 flex flex-col gap-1 custom-scrollbar">
        <NavItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" isExpanded={isExpanded} />
        <NavItem to="/projects" icon={Target} label="Projects" isExpanded={isExpanded} />
        <NavItem to="/" icon={CheckSquare} label="Boards" isExpanded={isExpanded} />
        <NavItem to="/sprints" icon={Calendar} label="Sprint Planning" isExpanded={isExpanded} />
        <NavItem to="/team" icon={Users} label="Team Members" isExpanded={isExpanded} />
        <NavItem to="/calendar" icon={Calendar} label="Calendar" isExpanded={isExpanded} />
      </div>

      <div className="p-3 border-t border-border mt-auto">
        <NavItem to="/settings" icon={Settings} label="Settings" isExpanded={isExpanded} />
      </div>
    </motion.aside>
  );
}
