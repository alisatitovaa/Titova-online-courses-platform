import { CourseService } from '../services/course.service';
import prisma from '../utils/database';

describe('CourseService', () => {
  beforeEach(async () => {
    await prisma.course.deleteMany();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('createCourse', () => {
    it('should create a new course', async () => {
      const courseData = {
        title: 'Test Course',
        description: 'Test Description',
        instructorName: 'Test Instructor',
        price: 99.99,
        isPublished: true,
      };

      const course = await CourseService.createCourse(courseData);

      expect(course).toHaveProperty('id');
      expect(course.title).toBe(courseData.title);
      expect(course.description).toBe(courseData.description);
      expect(course.instructorName).toBe(courseData.instructorName);
      expect(course.price).toBe(courseData.price);
      expect(course.isPublished).toBe(courseData.isPublished);
    });
  });

  describe('getCourseById', () => {
    it('should return a course by id', async () => {
      const course = await CourseService.createCourse({
        title: 'Test Course',
        description: 'Test Description',
        instructorName: 'Test Instructor',
        price: 99.99,
      });

      const foundCourse = await CourseService.getCourseById(course.id);
      expect(foundCourse?.id).toBe(course.id);
    });

    it('should return null for non-existent course', async () => {
      const foundCourse = await CourseService.getCourseById('non-existent-id');
      expect(foundCourse).toBeNull();
    });
  });
});