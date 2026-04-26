export type Priority = 'Urgent' | 'High' | 'Medium' | 'Low';
export type Status = 'Backlog' | 'To Do' | 'In Progress' | 'In Review' | 'Testing' | 'Done';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  isOnline: boolean;
}

export interface Comment {
  id: string;
  userId: string;
  text: string;
  createdAt: string;
}

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  assignees: string[]; // user IDs
  dueDate: string;
  estimatedHours: number;
  tags: string[];
  comments: Comment[];
  subtasks: Subtask[];
  attachments: number;
}

export interface BoardColumn {
  id: Status;
  title: string;
}

export interface Project {
  id: string;
  name: string;
  key: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: string;
}
