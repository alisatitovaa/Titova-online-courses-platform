export interface CreateModuleData {
    courseId: string;
    title: string;
    order: number;
  }
  
  export interface UpdateModuleData {
    title?: string;
    order?: number;
  }