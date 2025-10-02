import { Observable } from 'rxjs';
import { StudentEntity } from '../entities/student.entity';
import { Gender } from '../../enum/gender.enum';

export abstract class StudentRepository {
    abstract getAll(): Observable<StudentEntity[]>;
    abstract add(student: StudentEntity, classroomId: number): Observable<StudentEntity>;
    abstract delete(studentId: number): Observable<void>;
    abstract update(
        studentId: number,
        name: string,
        email: string,
        gender: Gender,
        dob: Date,
        classroomId: number
    ): Observable<StudentEntity>;
}
