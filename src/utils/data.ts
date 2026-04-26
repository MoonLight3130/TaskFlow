export type Priority = 'Low' | 'Medium' | 'High';
export type ColumnId = 'todo' | 'in-progress' | 'done';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate: string;
  assignees: string[];
}

export interface ColumnData {
  id: ColumnId;
  title: string;
  taskIds: string[];
}

export interface BoardData {
  tasks: Record<string, Task>;
  columns: Record<ColumnId, ColumnData>;
  columnOrder: ColumnId[];
}

export const initialData: BoardData = {
  tasks: {
    'task-1': {
      id: 'task-1',
      title: 'Design Design System',
      description: 'Create a comprehensive design system for the new dashboard including typography, colors, and components.',
      priority: 'High',
      dueDate: 'Oct 24',
      assignees: ['AM', 'JS']
    },
    'task-2': {
      id: 'task-2',
      title: 'API Integration',
      description: 'Connect the frontend with the REST API endpoints for user authentication and task management.',
      priority: 'High',
      dueDate: 'Oct 25',
      assignees: ['AM']
    },
    'task-3': {
      id: 'task-3',
      title: 'User Testing',
      description: 'Conduct usability testing sessions with 5 key users.',
      priority: 'Medium',
      dueDate: 'Oct 28',
      assignees: ['JS', 'KL']
    },
    'task-4': {
      id: 'task-4',
      title: 'Update Documentation',
      description: 'Update the readme and internal wiki with the new deployment process.',
      priority: 'Low',
      dueDate: 'Nov 1',
      assignees: ['KL']
    },
    'task-5': {
      id: 'task-5',
      title: 'Fix Navigation Bug',
      description: 'Resolve the issue where the sidebar overlaps with the main content on mobile devices.',
      priority: 'Medium',
      dueDate: 'Oct 22',
      assignees: ['AM']
    }
  },
  columns: {
    'todo': {
      id: 'todo',
      title: 'To Do',
      taskIds: ['task-1', 'task-2', 'task-4']
    },
    'in-progress': {
      id: 'in-progress',
      title: 'In Progress',
      taskIds: ['task-3']
    },
    'done': {
      id: 'done',
      title: 'Done',
      taskIds: ['task-5']
    }
  },
  columnOrder: ['todo', 'in-progress', 'done']
};
