export interface Project {
    id?: number;
    title: string;
    description: string;
    tasks?: Task[],
    userId?: string;
  }
  export interface Task {
    id: number;
    projectId: number;
    title: string;
    description: string;
    status: number;
  }