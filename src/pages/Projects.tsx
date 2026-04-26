import { FolderGit2, Plus, MoreHorizontal } from 'lucide-react';

const mockProjects = [
  { id: 1, name: 'TaskFlow Pro Redesign', key: 'TFP', lead: 'Alex Morgan', status: 'Active', progress: 75 },
  { id: 2, name: 'Marketing Website', key: 'MKT', lead: 'Taylor Swift', status: 'Planning', progress: 20 },
  { id: 3, name: 'Backend API v2', key: 'API', lead: 'Casey Lee', status: 'Active', progress: 45 },
  { id: 4, name: 'Mobile App React Native', key: 'MOB', lead: 'Jordan Smith', status: 'Paused', progress: 10 },
];

export function Projects() {
  return (
    <div className="p-8 max-w-7xl mx-auto h-full flex flex-col">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-tight">Projects</h1>
          <p className="text-gray-500">Manage all your company projects in one place.</p>
        </div>
        <button className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-xl font-medium shadow-lg shadow-primary/30 flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95">
          <Plus className="w-5 h-5" /> Create Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProjects.map(project => (
          <div key={project.id} className="bg-surface border border-border rounded-2xl p-6 shadow-sm hover:border-primary/50 transition-colors group cursor-pointer">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-indigo-500/10 text-indigo-500 rounded-xl flex items-center justify-center">
                <FolderGit2 className="w-6 h-6" />
              </div>
              <button className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{project.name}</h3>
            <p className="text-sm text-gray-500 mb-4">Key: {project.key} • Lead: {project.lead}</p>
            
            <div className="flex items-center justify-between text-xs font-semibold mb-2">
              <span className={`px-2 py-1 rounded-md ${
                project.status === 'Active' ? 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400' :
                project.status === 'Planning' ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400' :
                'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
              }`}>
                {project.status}
              </span>
              <span className="text-gray-500">{project.progress}%</span>
            </div>
            <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full" 
                style={{ width: `${project.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
