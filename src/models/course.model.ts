export interface CreateCourseData {
    title: string;
    description: string;
    instructorName: string;
    price: number;
    isPublished?: boolean;
  }
  
  export interface UpdateCourseData {
    title?: string;
    description?: string;
    instructorName?: string;
    price?: number;
    isPublished?: boolean;
  }