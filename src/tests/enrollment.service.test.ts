import { describe, beforeEach, afterAll, it, expect } from '@jest/globals';
import { CourseService } from '../services/course.service';
import { ModuleService } from '../services/module.service';
import { LessonService } from '../services/lesson.service';
import { EnrollmentService } from '../services/enrollment.service';
import prisma from '../utils/database';

describe('EnrollmentService', () => {
  let courseId: string;
  let moduleId: string;
  let lessonId: string;

  beforeEach(async () => {
    await prisma.enrollment.deleteMany();
    await prisma.lesson.deleteMany();
    await prisma.module.deleteMany();
    await prisma.course.deleteMany();

    // Create test data
    const course = await CourseService.createCourse({
      title: 'Test Course',
      description: 'Test Description',
      instructorName: 'Test Instructor',
      price: 99.99,
    });
    courseId = course.id;

    const module = await ModuleService.createModule({
      courseId,
      title: 'Test Module',
      order: 1,
    });
    moduleId = module.id;

    const lesson = await LessonService.createLesson({
      moduleId,
      title: 'Test Lesson',
      content: 'Test Content',
      order: 1,
    });
    lessonId = lesson.id;
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('enrollStudent', () => {
    it('should enroll a student in a course', async () => {
      const enrollment = await EnrollmentService.enrollStudent({
        courseId,
        studentId: 'student-123',
      });

      expect(enrollment).toHaveProperty('id');
      expect(enrollment.courseId).toBe(courseId);
      expect(enrollment.studentId).toBe('student-123');
      expect(enrollment.progress).toBe(0);
    });
  });

  describe('markLessonCompleted', () => {
    it('should mark a lesson as completed and update progress', async () => {
      const enrollment = await EnrollmentService.enrollStudent({
        courseId,
        studentId: 'student-123',
      });

      const updatedEnrollment = await EnrollmentService.markLessonCompleted({
        enrollmentId: enrollment.id,
        lessonId,
      });

      expect(updatedEnrollment.completedLessons).toHaveLength(1);
      expect(updatedEnrollment.completedLessons[0].id).toBe(lessonId);
      expect(updatedEnrollment.progress).toBe(100); // Only one lesson in course
    });
  });

  describe('getNextLesson', () => {
    it('should return the next uncompleted lesson', async () => {
      const enrollment = await EnrollmentService.enrollStudent({
        courseId,
        studentId: 'student-123',
      });

      const nextLesson = await EnrollmentService.getNextLesson(enrollment.id);
      expect(nextLesson?.id).toBe(lessonId);
    });

    it('should return null when all lessons are completed', async () => {
      const enrollment = await EnrollmentService.enrollStudent({
        courseId,
        studentId: 'student-123',
      });

      await EnrollmentService.markLessonCompleted({
        enrollmentId: enrollment.id,
        lessonId,
      });

      const nextLesson = await EnrollmentService.getNextLesson(enrollment.id);
      expect(nextLesson).toBeNull();
    });
  });
});