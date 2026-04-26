import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, FileText, Calendar, Users, Settings, Activity } from 'lucide-react';

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const actions = [
    { id: 'dashboard', name: 'Go to Dashboard', icon: Activity, onSelect: () => navigate('/dashboard') },
    { id: 'projects', name: 'Go to Projects', icon: FileText, onSelect: () => navigate('/projects') },
    { id: 'boards', name: 'Go to Boards', icon: FileText, onSelect: () => navigate('/') },
    { id: 'calendar', name: 'Go to Calendar', icon: Calendar, onSelect: () => navigate('/calendar') },
    { id: 'team', name: 'Go to Team', icon: Users, onSelect: () => navigate('/team') },
    { id: 'settings', name: 'Go to Settings', icon: Settings, onSelect: () => navigate('/settings') },
  ];

  const filteredActions = query === '' 
    ? actions 
    : actions.filter(action => action.name.toLowerCase().includes(query.toLowerCase()));

  const handleSelect = (action: typeof actions[0]) => {
    action.onSelect();
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[10vh] px-4 bg-black/40 backdrop-blur-sm transition-opacity" onClick={() => setIsOpen(false)}>
      <div 
        className="w-full max-w-xl bg-surface border border-border rounded-xl shadow-2xl overflow-hidden flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center px-4 border-b border-border">
          <Search className="w-5 h-5 text-gray-400" />
          <input 
            ref={inputRef}
            type="text" 
            placeholder="Type a command or search..."
            className="flex-1 w-full p-4 bg-transparent outline-none text-gray-900 dark:text-white placeholder-gray-500"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="text-xs text-gray-400 font-mono bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">ESC</div>
        </div>
        
        {filteredActions.length > 0 ? (
          <div className="max-h-80 overflow-y-auto py-2">
            {filteredActions.map((action, idx) => (
              <button 
                key={action.id}
                onClick={() => handleSelect(action)}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 text-left transition-colors focus:bg-gray-50 dark:focus:bg-gray-800/50 outline-none"
                autoFocus={idx === 0}
              >
                <action.icon className="w-5 h-5 text-gray-500" />
                <span className="text-gray-700 dark:text-gray-200 font-medium">{action.name}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="px-4 py-8 text-center text-sm text-gray-500">
            No results found for "{query}"
          </div>
        )}
      </div>
    </div>
  );
}
