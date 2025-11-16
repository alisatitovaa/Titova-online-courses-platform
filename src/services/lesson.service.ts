import prisma from '../utils/database';
import { CreateLessonData, UpdateLessonData } from '../models/lesson.model';

export class LessonService {
  static async getLessonsByModuleId(moduleId: string) {
    return prisma.lesson.findMany({
      where: { moduleId },
      orderBy: { order: 'asc' }
    });
  }

  static async getLessonById(id: string) {
    return prisma.lesson.findUnique({
      where: { id },
    });
  }

  static async createLesson(data: CreateLessonData) {
    return prisma.lesson.create({
      data: {
        moduleId: data.moduleId,
        title: data.title,
        content: data.content,
        videoUrl: data.videoUrl,
        order: data.order,
      },
    });
  }

  static async updateLesson(id: string, data: UpdateLessonData) {
    return prisma.lesson.update({
      where: { id },
      data,
    });
  }

  static async deleteLesson(id: string) {
    return prisma.lesson.delete({
      where: { id },
    });
  }
}