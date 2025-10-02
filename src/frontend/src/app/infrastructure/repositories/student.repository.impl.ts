import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { StudentRepository } from '../../domain/repositories/student.repository';
import { StudentEntity } from '../../domain/entities/student.entity';
import { Gender } from '../../enum/gender.enum';
import { StudentHttpClient } from '../http/student-http.client';

@Injectable({
    providedIn: 'root'
})
export class StudentRepositoryImpl extends StudentRepository {
    constructor(private studentHttpClient: StudentHttpClient) {
        super();
    }

    getAll(): Observable<StudentEntity[]> {
        return this.studentHttpClient.getAll();
    }

    add(student: StudentEntity, classroomId: number): Observable<StudentEntity> {
        return this.studentHttpClient.add(student, classroomId);
    }

    delete(studentId: number): Observable<void> {
        return this.studentHttpClient.delete(studentId);
    }

    update(
        studentId: number,
        name: string,
        email: string,
        gender: Gender,
        dob: Date,
        classroomId: number
    ): Observable<StudentEntity> {
        return this.studentHttpClient.update(studentId, name, email, gender, dob, classroomId);
    }
}
