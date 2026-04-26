import { useState } from 'react';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import type { DropResult } from '@hello-pangea/dnd';
import { TaskCard } from './TaskCard';
import { TaskModal } from './TaskModal';
import { useTaskStore } from '../store/useTaskStore';
import type { Status, Task } from '../types';
import { Plus } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function KanbanBoard() {
  const { tasks, columns, addTask, moveTask } = useTaskStore();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    moveTask(draggableId, destination.droppableId as Status, destination.index);
  };

  const handleAddTask = () => {
    const title = window.prompt("Enter task title:");
    if (!title) return;

    addTask({
      title,
      description: "Provide description...",
      status: 'Backlog',
      priority: 'Medium',
      assignees: ['u1'],
      dueDate: new Date().toISOString().split('T')[0],
      estimatedHours: 4,
      tags: ['New']
    });
  };

  return (
    <div className="flex-1 p-8 overflow-x-auto custom-scrollbar">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-tight">Active Sprint</h1>
          <p className="text-gray-500">Track team progress and task states.</p>
        </div>
        <button 
          onClick={handleAddTask}
          className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-xl font-medium shadow-lg shadow-primary/30 flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95"
        >
          <Plus className="w-5 h-5" /> Add Task
        </button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-6 h-full min-h-[500px]">
          {columns.map((column) => {
            const columnTasks = tasks.filter(t => t.status === column.id);

            return (
              <div key={column.id} className="flex flex-col w-80 flex-shrink-0">
                <div className="flex items-center justify-between mb-4 px-1">
                  <h3 className="font-bold text-gray-700 dark:text-gray-200 flex items-center gap-2">
                    {column.title}
                    <span className="bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs py-0.5 px-2 rounded-full font-bold">
                      {columnTasks.length}
                    </span>
                  </h3>
                  <button onClick={handleAddTask} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                    <Plus className="w-5 h-5" />
                  </button>
                </div>

                <Droppable droppableId={column.id}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={twMerge(
                        clsx(
                          "flex-1 bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-3 border-2 border-dashed transition-colors",
                          snapshot.isDraggingOver ? "border-primary/50 bg-primary/5" : "border-transparent"
                        )
                      )}
                    >
                      {columnTasks.map((task, index) => (
                        <div key={task.id} onClick={() => setSelectedTask(task)}>
                          <TaskCard task={task} index={index} />
                        </div>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            );
          })}
        </div>
      </DragDropContext>
      
      <TaskModal 
        task={selectedTask} 
        isOpen={!!selectedTask} 
        onClose={() => setSelectedTask(null)} 
      />
    </div>
  );
}
