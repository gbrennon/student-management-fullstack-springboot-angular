import { Observable } from 'rxjs';
import { FacultyEntity } from '../entities/faculty.entity';

export abstract class FacultyRepository {
    abstract getAll(): Observable<FacultyEntity[]>;
    abstract add(faculty: FacultyEntity): Observable<FacultyEntity>;
    abstract delete(facultyId: number): Observable<void>;
    abstract update(facultyId: number, name: string): Observable<FacultyEntity>;
}
