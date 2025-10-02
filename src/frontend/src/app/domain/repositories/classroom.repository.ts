import { Observable } from 'rxjs';
import { ClassroomEntity } from '../entities/classroom.entity';

export abstract class ClassroomRepository {
    abstract getAll(): Observable<ClassroomEntity[]>;
    abstract add(classroom: ClassroomEntity, facultyId: number): Observable<ClassroomEntity>;
    abstract delete(classroomId: number): Observable<void>;
    abstract update(classroomId: number, name: string, facultyId: number): Observable<ClassroomEntity>;
}
