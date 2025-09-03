export interface Task {
    id: number;
    title: string;
    description: string;
    category: string;
    dueDate?: string;
    completed: boolean;
    completedAt?: string;
    priority: string;
}
