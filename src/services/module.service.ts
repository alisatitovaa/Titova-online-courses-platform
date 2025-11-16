import prisma from '../utils/database';
import { CreateModuleData, UpdateModuleData } from '../models/module.model';

export class ModuleService {
  static async getModulesByCourseId(courseId: string) {
    return prisma.module.findMany({
      where: { courseId },
      include: {
        lessons: {
          orderBy: { order: 'asc' }
        }
      },
      orderBy: { order: 'asc' }
    });
  }

  static async getModuleById(id: string) {
    return prisma.module.findUnique({
      where: { id },
      include: {
        lessons: {
          orderBy: { order: 'asc' }
        }
      }
    });
  }

  static async createModule(data: CreateModuleData) {
    return prisma.module.create({
      data: {
        courseId: data.courseId,
        title: data.title,
        order: data.order,
      },
    });
  }

  static async updateModule(id: string, data: UpdateModuleData) {
    return prisma.module.update({
      where: { id },
      data,
    });
  }

  static async deleteModule(id: string) {
    return prisma.module.delete({
      where: { id },
    });
  }
}