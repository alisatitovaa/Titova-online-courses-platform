import express, { Request, Response } from 'express';
import { CourseService } from './services/course.service';
import { ModuleService } from './services/module.service';
import { LessonService } from './services/lesson.service';
import { EnrollmentService } from './services/enrollment.service';

const app = express();
app.use(express.json());

// Course routes
app.get('/courses', async (req: Request, res: Response) => {
  try {
    const courses = await CourseService.getAllCourses();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/courses', async (req: Request, res: Response) => {
  try {
    const course = await CourseService.createCourse(req.body);
    res.status(201).json(course);
  } catch (error) {
    res.status(400).json({ error: 'Bad request' });
  }
});

// Enrollment routes
app.post('/enrollments', async (req: Request, res: Response) => {
  try {
    const enrollment = await EnrollmentService.enrollStudent(req.body);
    res.status(201).json(enrollment);
  } catch (error) {
    res.status(400).json({ error: 'Bad request' });
  }
});

app.post('/enrollments/:id/complete-lesson', async (req: Request, res: Response) => {
  try {
    const enrollment = await EnrollmentService.markLessonCompleted({
      enrollmentId: req.params.id,
      lessonId: req.body.lessonId,
    });
    res.json(enrollment);
  } catch (error) {
    res.status(400).json({ error: 'Bad request' });
  }
});

app.get('/enrollments/:id/next-lesson', async (req: Request, res: Response) => {
  try {
    const nextLesson = await EnrollmentService.getNextLesson(req.params.id);
    res.json(nextLesson);
  } catch (error) {
    res.status(400).json({ error: 'Bad request' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});