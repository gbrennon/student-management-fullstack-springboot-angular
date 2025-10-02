import { Observable } from 'rxjs';
import { ResultEntity } from '../entities/result.entity';

export abstract class ResultRepository {
    abstract getAll(): Observable<ResultEntity[]>;
    abstract add(result: ResultEntity, studentId: number, courseId: number): Observable<ResultEntity>;
    abstract delete(resultId: number): Observable<void>;
    abstract update(resultId: number, grade: number, studentId: number, courseId: number): Observable<ResultEntity>;
}
