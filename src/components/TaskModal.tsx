import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CalendarDays, AlignLeft, CheckSquare, MessageSquare, Paperclip, Activity, Tag, Users } from 'lucide-react';
import type { Task } from '../types';
import { useTaskStore } from '../store/useTaskStore';

interface TaskModalProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
}

export function TaskModal({ task, isOpen, onClose }: TaskModalProps) {
  if (!task || !isOpen) return null;

  const { updateTask, users } = useTaskStore();
  const [description, setDescription] = useState(task.description);
  const [isEditingDesc, setIsEditingDesc] = useState(false);

  const handleSaveDescription = () => {
    updateTask(task.id, { description });
    setIsEditingDesc(false);
  };

  const assignees = task.assignees.map(id => users.find(u => u.id === id)).filter(Boolean);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-surface w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-border"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono bg-gray-100 dark:bg-gray-800 text-gray-500 px-2 py-1 rounded">
                {task.id}
              </span>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {task.title}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 flex flex-col lg:flex-row gap-8 custom-scrollbar">
            
            {/* Main Content Area */}
            <div className="flex-1 space-y-8">
              
              {/* Description */}
              <section>
                <div className="flex items-center gap-2 mb-3">
                  <AlignLeft className="w-5 h-5 text-gray-500" />
                  <h3 className="font-semibold text-gray-900 dark:text-white">Description</h3>
                </div>
                {isEditingDesc ? (
                  <div className="space-y-3">
                    <textarea 
                      value={description}
                      onChange={e => setDescription(e.target.value)}
                      className="w-full h-32 p-3 bg-gray-50 dark:bg-gray-800 border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none resize-none"
                    />
                    <div className="flex gap-2">
                      <button onClick={handleSaveDescription} className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-hover">Save</button>
                      <button onClick={() => setIsEditingDesc(false)} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-sm font-medium rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div 
                    onClick={() => setIsEditingDesc(true)}
                    className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 cursor-text transition-colors border border-transparent hover:border-border min-h-[100px]"
                  >
                    <p className="text-gray-600 dark:text-gray-300 whitespace-pre-wrap text-sm">
                      {task.description || "Add a more detailed description..."}
                    </p>
                  </div>
                )}
              </section>

              {/* Subtasks */}
              <section>
                <div className="flex items-center gap-2 mb-3">
                  <CheckSquare className="w-5 h-5 text-gray-500" />
                  <h3 className="font-semibold text-gray-900 dark:text-white">Subtasks</h3>
                </div>
                <div className="space-y-2">
                  {task.subtasks.map(subtask => (
                    <div key={subtask.id} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-border">
                      <input 
                        type="checkbox" 
                        checked={subtask.completed} 
                        readOnly
                        className="w-4 h-4 text-primary rounded border-gray-300 focus:ring-primary"
                      />
                      <span className={`text-sm ${subtask.completed ? 'text-gray-400 line-through' : 'text-gray-700 dark:text-gray-200'}`}>
                        {subtask.title}
                      </span>
                    </div>
                  ))}
                  <button className="text-sm font-medium text-gray-500 hover:text-primary transition-colors flex items-center gap-1 mt-2">
                    + Add subtask
                  </button>
                </div>
              </section>

              {/* Comments */}
              <section>
                <div className="flex items-center gap-2 mb-3">
                  <MessageSquare className="w-5 h-5 text-gray-500" />
                  <h3 className="font-semibold text-gray-900 dark:text-white">Comments</h3>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold flex-shrink-0">
                    U
                  </div>
                  <div className="flex-1">
                    <textarea 
                      placeholder="Add a comment..."
                      className="w-full p-3 bg-gray-50 dark:bg-gray-800 border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none resize-none h-20"
                    />
                    <button className="mt-2 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors">
                      Comment
                    </button>
                  </div>
                </div>
                
                <div className="mt-6 space-y-4">
                  {task.comments.map(comment => {
                    const author = users.find(u => u.id === comment.userId);
                    return (
                      <div key={comment.id} className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                          {author?.avatar}
                        </div>
                        <div>
                          <div className="flex items-baseline gap-2 mb-1">
                            <span className="font-medium text-gray-900 dark:text-white text-sm">{author?.name}</span>
                            <span className="text-xs text-gray-500">{new Date(comment.createdAt).toLocaleDateString()}</span>
                          </div>
                          <p className="text-gray-600 dark:text-gray-300 text-sm bg-gray-50 dark:bg-gray-800 p-3 rounded-xl rounded-tl-none border border-border">
                            {comment.text}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>

            {/* Sidebar Details Area */}
            <div className="w-full lg:w-72 space-y-6">
              
              <div className="space-y-4">
                {/* Status */}
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Status</h4>
                  <select 
                    value={task.status}
                    onChange={(e) => updateTask(task.id, { status: e.target.value as any })}
                    className="w-full p-2 bg-gray-50 dark:bg-gray-800 border border-border rounded-lg text-sm font-medium text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="Backlog">Backlog</option>
                    <option value="To Do">To Do</option>
                    <option value="In Progress">In Progress</option>
                    <option value="In Review">In Review</option>
                    <option value="Testing">Testing</option>
                    <option value="Done">Done</option>
                  </select>
                </div>

                {/* Assignees */}
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1"><Users className="w-3 h-3"/> Assignees</h4>
                  <div className="flex items-center gap-2 flex-wrap">
                    {assignees.map(user => (
                      <div key={user!.id} className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full border border-border">
                        <div className="w-5 h-5 rounded-full bg-indigo-500 text-white text-[10px] font-bold flex items-center justify-center">
                          {user!.avatar}
                        </div>
                        <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{user!.name}</span>
                      </div>
                    ))}
                    <button className="w-7 h-7 rounded-full border border-dashed border-gray-400 flex items-center justify-center text-gray-500 hover:text-primary hover:border-primary transition-colors">
                      +
                    </button>
                  </div>
                </div>

                {/* Dates */}
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1"><CalendarDays className="w-3 h-3"/> Due Date</h4>
                  <input 
                    type="date" 
                    value={task.dueDate}
                    onChange={(e) => updateTask(task.id, { dueDate: e.target.value })}
                    className="w-full p-2 bg-gray-50 dark:bg-gray-800 border border-border rounded-lg text-sm font-medium text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Priority */}
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1"><Activity className="w-3 h-3"/> Priority</h4>
                  <select 
                    value={task.priority}
                    onChange={(e) => updateTask(task.id, { priority: e.target.value as any })}
                    className="w-full p-2 bg-gray-50 dark:bg-gray-800 border border-border rounded-lg text-sm font-medium text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="Urgent">Urgent</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

                {/* Tags */}
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1"><Tag className="w-3 h-3"/> Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {task.tags.map(tag => (
                      <span key={tag} className="text-xs font-medium px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded border border-border">
                        {tag}
                      </span>
                    ))}
                    <button className="text-xs font-medium px-2 py-1 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded border border-dashed border-gray-400 transition-colors">
                      + Add
                    </button>
                  </div>
                </div>

                {/* Attachments */}
                <div className="pt-4 border-t border-border">
                   <button className="w-full py-2 bg-gray-50 dark:bg-gray-800 border border-border hover:border-primary text-gray-700 dark:text-gray-200 text-sm font-medium rounded-lg flex items-center justify-center gap-2 transition-colors">
                     <Paperclip className="w-4 h-4" /> Add Attachment
                   </button>
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
