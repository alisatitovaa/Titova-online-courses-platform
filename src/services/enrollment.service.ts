import prisma from '../utils/database';
import { CreateEnrollmentData, MarkLessonCompletedData } from '../models/enrollment.model';

export class EnrollmentService {
  static async enrollStudent(data: CreateEnrollmentData) {
    return prisma.enrollment.create({
      data: {
        courseId: data.courseId,
        studentId: data.studentId,
        progress: 0,
      },
    });
  }

  static async getEnrollmentById(id: string) {
    return prisma.enrollment.findUnique({
      where: { id },
      include: {
        course: {
          include: {
            modules: {
              include: {
                lessons: true
              }
            }
          }
        },
        completedLessons: true
      }
    });
  }

  static async getEnrollmentsByStudentId(studentId: string) {
    return prisma.enrollment.findMany({
      where: { studentId },
      include: {
        course: {
          include: {
            modules: {
              include: {
                lessons: true
              }
            }
          }
        },
        completedLessons: true
      }
    });
  }

  static async getEnrollmentsByCourseId(courseId: string) {
    return prisma.enrollment.findMany({
      where: { courseId },
      include: {
        completedLessons: true
      }
    });
  }

  static async markLessonCompleted(data: MarkLessonCompletedData) {
    const enrollment = await prisma.enrollment.findUnique({
      where: { id: data.enrollmentId },
      include: {
        completedLessons: true,
        course: {
          include: {
            modules: {
              include: {
                lessons: true
              }
            }
          }
        }
      }
    });

    if (!enrollment) {
      throw new Error('Enrollment not found');
    }

    // Check if lesson already completed
    const alreadyCompleted = enrollment.completedLessons.some(
      (lesson: { id: string }) => lesson.id === data.lessonId
    );

    if (alreadyCompleted) {
      return enrollment;
    }

    // Add lesson to completed lessons
    const updatedEnrollment = await prisma.enrollment.update({
      where: { id: data.enrollmentId },
      data: {
        completedLessons: {
          connect: { id: data.lessonId }
        }
      },
      include: {
        completedLessons: true,
        course: {
          include: {
            modules: {
              include: {
                lessons: true
              }
            }
          }
        }
      }
    });

    // Recalculate progress
    await this.calculateProgress(data.enrollmentId);

    return this.getEnrollmentById(data.enrollmentId);
  }

  static async calculateProgress(enrollmentId: string) {
    const enrollment = await prisma.enrollment.findUnique({
      where: { id: enrollmentId },
      include: {
        completedLessons: true,
        course: {
          include: {
            modules: {
              include: {
                lessons: true
              }
            }
          }
        }
      }
    });

    if (!enrollment) {
      throw new Error('Enrollment not found');
    }

    const totalLessons = enrollment.course.modules.reduce(
      (total: number, module: { lessons: any[] }) => total + module.lessons.length, 0
    );

    const completedLessonsCount = enrollment.completedLessons.length;
    const progress = totalLessons > 0 ? (completedLessonsCount / totalLessons) * 100 : 0;

    await prisma.enrollment.update({
      where: { id: enrollmentId },
      data: { progress }
    });

    return progress;
  }

  static async getNextLesson(enrollmentId: string) {
    const enrollment = await prisma.enrollment.findUnique({
      where: { id: enrollmentId },
      include: {
        completedLessons: true,
        course: {
          include: {
            modules: {
              include: {
                lessons: {
                  orderBy: { order: 'asc' }
                }
              },
              orderBy: { order: 'asc' }
            }
          }
        }
      }
    });

    if (!enrollment) {
      throw new Error('Enrollment not found');
    }

    const completedLessonIds = new Set(enrollment.completedLessons.map((lesson: { id: string }) => lesson.id));

    for (const module of enrollment.course.modules) {
      for (const lesson of module.lessons) {
        if (!completedLessonIds.has(lesson.id)) {
          return lesson;
        }
      }
    }

    return null; // All lessons completed
  }
}