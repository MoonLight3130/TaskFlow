import { Draggable } from '@hello-pangea/dnd';
import { CalendarDays, MoreHorizontal, MessageSquare, Paperclip, CheckSquare } from 'lucide-react';
import type { Task } from '../types';
import { useTaskStore } from '../store/useTaskStore';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface TaskCardProps {
  task: Task;
  index: number;
}

const priorityColors = {
  Urgent: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400',
  High: 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-400',
  Medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-500/20 dark:text-yellow-400',
  Low: 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400'
};

export function TaskCard({ task, index }: TaskCardProps) {
  const { users } = useTaskStore();
  const assignees = task.assignees.map(id => users.find(u => u.id === id)).filter(Boolean);

  const completedSubtasks = task.subtasks.filter(s => s.completed).length;
  const totalSubtasks = task.subtasks.length;

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={twMerge(
            clsx(
              "p-4 mb-3 rounded-2xl bg-surface border border-border shadow-sm group hover:border-primary/50 transition-colors",
              snapshot.isDragging && "shadow-xl border-primary scale-[1.02] rotate-1 z-50 cursor-grabbing",
              !snapshot.isDragging && "cursor-grab"
            )
          )}
          style={provided.draggableProps.style}
        >
          <div className="flex justify-between items-start mb-3">
            <span className={twMerge(clsx("text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-md", priorityColors[task.priority]))}>
              {task.priority}
            </span>
            <button className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
          
          <h4 className="font-bold text-sm text-gray-900 dark:text-white mb-2 leading-tight">
            {task.title}
          </h4>
          
          {task.tags && task.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {task.tags.map(tag => (
                <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 font-medium border border-border">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {assignees.map((user, i) => (
                  <div 
                    key={user!.id} 
                    className={clsx(
                      "w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white ring-2 ring-surface relative",
                      i % 2 === 0 ? "bg-indigo-500" : "bg-emerald-500"
                    )}
                    title={user!.name}
                  >
                    {user!.avatar}
                    {user!.isOnline && <span className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full border border-surface"></span>}
                  </div>
                ))}
              </div>
              <div className="flex items-center text-gray-400 text-xs gap-2">
                {task.comments.length > 0 && (
                  <span className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer">
                    <MessageSquare className="w-3 h-3"/> {task.comments.length}
                  </span>
                )}
                {task.attachments > 0 && (
                  <span className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer">
                    <Paperclip className="w-3 h-3"/> {task.attachments}
                  </span>
                )}
                {totalSubtasks > 0 && (
                  <span className={clsx("flex items-center gap-1 transition-colors cursor-pointer", completedSubtasks === totalSubtasks ? "text-green-500" : "hover:text-primary")}>
                    <CheckSquare className="w-3 h-3"/> {completedSubtasks}/{totalSubtasks}
                  </span>
                )}
              </div>
            </div>
            
            <div className={clsx(
              "flex items-center text-[10px] font-semibold px-2 py-1 rounded-md",
              new Date(task.dueDate) < new Date() && task.status !== 'Done' 
                ? "text-red-600 bg-red-50 dark:bg-red-500/10" 
                : "text-gray-500 bg-gray-100 dark:bg-gray-800 dark:text-gray-400"
            )}>
              <CalendarDays className="w-3 h-3 mr-1" />
              {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
}
