export interface CreateEnrollmentData {
    courseId: string;
    studentId: string;
  }
  
  export interface MarkLessonCompletedData {
    enrollmentId: string;
    lessonId: string;
  }
  