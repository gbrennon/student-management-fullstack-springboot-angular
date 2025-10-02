import { Observable } from 'rxjs';
import { CourseEntity } from '../entities/course.entity';

export abstract class CourseRepository {
    abstract getAll(): Observable<CourseEntity[]>;
    abstract add(course: CourseEntity, facultyId: number): Observable<CourseEntity>;
    abstract delete(courseId: number): Observable<void>;
    abstract update(courseId: number, name: string, facultyId: number): Observable<CourseEntity>;
}
