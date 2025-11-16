import prisma from '../utils/database';
import { CreateCourseData, UpdateCourseData } from '../models/course.model';

export class CourseService {
  static async getAllCourses() {
    return prisma.course.findMany({
      include: {
        modules: {
          include: {
            lessons: true
          }
        }
      }
    });
  }

  static async getCourseById(id: string) {
    return prisma.course.findUnique({
      where: { id },
      include: {
        modules: {
          include: {
            lessons: true
          }
        }
      }
    });
  }

  static async createCourse(data: CreateCourseData) {
    return prisma.course.create({
      data: {
        title: data.title,
        description: data.description,
        instructorName: data.instructorName,
        price: data.price,
        isPublished: data.isPublished || false,
      },
    });
  }

  static async updateCourse(id: string, data: UpdateCourseData) {
    return prisma.course.update({
      where: { id },
      data,
    });
  }

  static async deleteCourse(id: string) {
    return prisma.course.delete({
      where: { id },
    });
  }

  static async getPublishedCourses() {
    return prisma.course.findMany({
      where: { isPublished: true },
      include: {
        modules: {
          include: {
            lessons: true
          }
        }
      }
    });
  }
}