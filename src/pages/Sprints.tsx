import { Activity, Plus, Calendar } from 'lucide-react';

export function Sprints() {
  return (
    <div className="p-8 max-w-7xl mx-auto h-full flex flex-col">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-tight">Sprint Planning</h1>
          <p className="text-gray-500">Organize your backlog and plan upcoming sprints.</p>
        </div>
        <button className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-xl font-medium shadow-lg shadow-primary/30 flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95">
          <Plus className="w-5 h-5" /> New Sprint
        </button>
      </div>

      <div className="bg-surface border border-border rounded-2xl shadow-sm overflow-hidden mb-8">
        <div className="p-6 border-b border-border bg-gray-50/50 dark:bg-gray-800/50 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Activity className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Active Sprint: Sprint 42</h2>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
            <Calendar className="w-4 h-4" />
            Apr 15 - Apr 29
          </div>
        </div>
        <div className="p-6">
          <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
            Currently working on authentication redesign and kanban board performance improvements.
          </p>
          <div className="flex gap-4 mb-4 text-sm">
            <div className="bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-lg font-medium text-gray-700 dark:text-gray-300">
              Issues: 24
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 px-3 py-1.5 rounded-lg font-medium text-blue-700 dark:text-blue-400">
              Story Points: 64
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 px-3 py-1.5 rounded-lg font-medium text-green-700 dark:text-green-400">
              Completed: 30%
            </div>
          </div>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-border flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Product Backlog</h2>
        </div>
        <div className="p-6 text-center py-12">
          <p className="text-gray-500 text-sm">Backlog items will appear here. Drag and drop to plan your next sprint.</p>
        </div>
      </div>
    </div>
  );
}
