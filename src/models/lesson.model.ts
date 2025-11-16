export interface CreateLessonData {
    moduleId: string;
    title: string;
    content: string;
    videoUrl?: string;
    order: number;
  }
  
  export interface UpdateLessonData {
    title?: string;
    content?: string;
    videoUrl?: string;
    order?: number;
  }