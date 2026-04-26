import { Mail, Phone, MoreHorizontal } from 'lucide-react';
import { useTaskStore } from '../store/useTaskStore';

export function Team() {
  const { users } = useTaskStore();

  return (
    <div className="p-8 max-w-7xl mx-auto h-full flex flex-col">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-tight">Team Members</h1>
          <p className="text-gray-500">Manage your team, roles, and permissions.</p>
        </div>
        <button className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-xl font-medium shadow-lg shadow-primary/30 transition-all transform hover:scale-105 active:scale-95">
          Invite Member
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {users.map(user => (
          <div key={user.id} className="bg-surface border border-border rounded-2xl p-6 shadow-sm text-center group relative overflow-hidden">
            <button className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreHorizontal className="w-5 h-5" />
            </button>
            <div className="w-20 h-20 mx-auto rounded-full bg-indigo-500 text-white flex items-center justify-center text-2xl font-bold shadow-md mb-4 relative">
              {user.avatar}
              {user.isOnline && (
                <span className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-surface"></span>
              )}
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">{user.name}</h3>
            <p className="text-sm text-primary font-medium mb-4">{user.role}</p>
            
            <div className="flex justify-center gap-3">
              <button className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-primary rounded-lg transition-colors">
                <Mail className="w-4 h-4" />
              </button>
              <button className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-primary rounded-lg transition-colors">
                <Phone className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
