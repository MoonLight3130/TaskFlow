import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Task, Status, BoardColumn, User, Notification } from '../types';

export const COLUMNS: BoardColumn[] = [
  { id: 'Backlog', title: 'Backlog' },
  { id: 'To Do', title: 'To Do' },
  { id: 'In Progress', title: 'In Progress' },
  { id: 'In Review', title: 'In Review' },
  { id: 'Testing', title: 'Testing' },
  { id: 'Done', title: 'Done' }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 'n1', title: 'Task Updated', message: 'Alex Morgan updated "Design Authentication Flow"', type: 'info', isRead: false, createdAt: new Date().toISOString() },
  { id: 'n2', title: 'Due Date Approaching', message: 'Kanban D&D is due in 24 hours', type: 'warning', isRead: false, createdAt: new Date().toISOString() },
  { id: 'n3', title: 'Completed', message: 'Casey Lee completed "Setup Zustand Store"', type: 'success', isRead: true, createdAt: new Date().toISOString() },
];

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alex Morgan', email: 'alex@example.com', avatar: 'AM', role: 'Product Manager', isOnline: true },
  { id: 'u2', name: 'Jordan Smith', email: 'jordan@example.com', avatar: 'JS', role: 'Frontend Engineer', isOnline: true },
  { id: 'u3', name: 'Casey Lee', email: 'casey@example.com', avatar: 'CL', role: 'Backend Engineer', isOnline: false },
  { id: 'u4', name: 'Taylor Swift', email: 'taylor@example.com', avatar: 'TS', role: 'UI/UX Designer', isOnline: true },
];

const INITIAL_TASKS: Task[] = [
  {
    id: 'TSK-101',
    title: 'Design Authentication Flow',
    description: 'Create wireframes and high-fidelity mockups for login, signup, forgot password, and OTP screens. Include dark mode variants.',
    status: 'In Progress',
    priority: 'High',
    assignees: ['u4'],
    dueDate: '2026-05-02',
    estimatedHours: 12,
    tags: ['Design', 'Auth'],
    comments: [],
    subtasks: [
      { id: 'sub-1', title: 'Wireframes', completed: true },
      { id: 'sub-2', title: 'Hi-Fi Mockups', completed: false }
    ],
    attachments: 2
  },
  {
    id: 'TSK-102',
    title: 'Implement Kanban Drag & Drop',
    description: 'Use @hello-pangea/dnd to build a smooth drag and drop interface across all workflow columns.',
    status: 'To Do',
    priority: 'Urgent',
    assignees: ['u2'],
    dueDate: '2026-04-28',
    estimatedHours: 8,
    tags: ['Frontend', 'Feature'],
    comments: [],
    subtasks: [],
    attachments: 0
  },
  {
    id: 'TSK-103',
    title: 'Setup Zustand Store',
    description: 'Initialize Zustand for global state management including persistence middleware.',
    status: 'Done',
    priority: 'High',
    assignees: ['u2', 'u3'],
    dueDate: '2026-04-26',
    estimatedHours: 4,
    tags: ['Architecture'],
    comments: [{ id: 'c1', userId: 'u2', text: 'Store is setup and tested.', createdAt: new Date().toISOString() }],
    subtasks: [],
    attachments: 0
  },
  {
    id: 'TSK-104',
    title: 'Database Schema Migration',
    description: 'Migrate users table to include role and online status fields.',
    status: 'Backlog',
    priority: 'Medium',
    assignees: ['u3'],
    dueDate: '2026-05-10',
    estimatedHours: 6,
    tags: ['Backend', 'Database'],
    comments: [],
    subtasks: [],
    attachments: 0
  }
];

interface TaskStore {
  tasks: Task[];
  users: User[];
  columns: BoardColumn[];
  notifications: Notification[];
  addTask: (task: Omit<Task, 'id' | 'comments' | 'subtasks' | 'attachments'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  moveTask: (taskId: string, newStatus: Status, newIndex: number) => void;
  markNotificationAsRead: (id: string) => void;
  clearNotifications: () => void;
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: INITIAL_TASKS,
      users: MOCK_USERS,
      columns: COLUMNS,
      notifications: MOCK_NOTIFICATIONS,
      addTask: (taskData) => {
        const newTask: Task = {
          ...taskData,
          id: `TSK-${Math.floor(Math.random() * 1000) + 200}`,
          comments: [],
          subtasks: [],
          attachments: 0
        };
        set({ tasks: [...get().tasks, newTask] });
      },
      updateTask: (id, updates) => {
        set({
          tasks: get().tasks.map(t => t.id === id ? { ...t, ...updates } : t)
        });
      },
      deleteTask: (id) => {
        set({ tasks: get().tasks.filter(t => t.id !== id) });
      },
      moveTask: (taskId, newStatus, newIndex) => {
        const tasks = [...get().tasks];
        const taskIndex = tasks.findIndex(t => t.id === taskId);
        if (taskIndex === -1) return;

        const task = tasks[taskIndex];
        
        // Remove from old position
        tasks.splice(taskIndex, 1);
        
        // Update status
        task.status = newStatus;
        
        // Insert into new position
        // We need to find where to insert it among tasks that have the newStatus
        const tasksInNewStatus = tasks.filter(t => t.status === newStatus);
        
        if (tasksInNewStatus.length === 0 || newIndex >= tasksInNewStatus.length) {
          tasks.push(task); // just put it at the end
        } else {
          const targetTask = tasksInNewStatus[newIndex];
          const globalInsertIndex = tasks.findIndex(t => t.id === targetTask.id);
          tasks.splice(globalInsertIndex, 0, task);
        }
        
        set({ tasks });
      },
      markNotificationAsRead: (id) => {
        set({
          notifications: get().notifications.map(n => n.id === id ? { ...n, isRead: true } : n)
        });
      },
      clearNotifications: () => {
        set({ notifications: [] });
      }
    }),
    {
      name: 'taskflow-pro-storage',
    }
  )
);
