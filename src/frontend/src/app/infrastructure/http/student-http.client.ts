import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { StudentEntity } from '../../domain/entities/student.entity';
import { ClassroomEntity } from '../../domain/entities/classroom.entity';
import { FacultyEntity } from '../../domain/entities/faculty.entity';
import { Gender } from '../../enum/gender.enum';
import { Student } from '../../interface/student';

@Injectable({
    providedIn: 'root'
})
export class StudentHttpClient {
    private backendURL = 'http://localhost:8080/api/spring-boot';

    constructor(private http: HttpClient) { }

    getAll(): Observable<StudentEntity[]> {
        return this.http.get<Student[]>(`${this.backendURL}/student`).pipe(
            map(students => students.map(student => this.mapToEntity(student)))
        );
    }

    add(student: StudentEntity, classroomId: number): Observable<StudentEntity> {
        const studentData = this.mapToInterface(student);
        return this.http.post<Student>(`${this.backendURL}/student/add/classroomId/${classroomId}`, studentData).pipe(
            map(student => this.mapToEntity(student))
        );
    }

    delete(studentId: number): Observable<void> {
        return this.http.delete<void>(`${this.backendURL}/student/delete/${studentId}`);
    }

    update(
        studentId: number,
        name: string,
        email: string,
        gender: Gender,
        dob: Date,
        classroomId: number
    ): Observable<StudentEntity> {
        const params = new HttpParams()
            .set('name', name)
            .set('email', email)
            .set('gender', gender)
            .set('dob', dob.toString())
            .set('classroomId', classroomId);

        return this.http.put<Student>(`${this.backendURL}/student/update/${studentId}`, params).pipe(
            map(student => this.mapToEntity(student))
        );
    }

    private mapToEntity(student: Student): StudentEntity {
        const facultyEntity = FacultyEntity.create({
            id: student.classroom.faculty.id,
            name: student.classroom.faculty.name
        });

        const classroomEntity = ClassroomEntity.create({
            id: student.classroom.id,
            name: student.classroom.name,
            faculty: facultyEntity
        });

        return StudentEntity.create({
            id: student.id,
            name: student.name,
            email: student.email,
            gender: student.gender,
            address: student.address,
            dob: student.dob,
            classroom: classroomEntity
        });
    }

    private mapToInterface(entity: StudentEntity): Student {
        return {
            id: entity.id,
            name: entity.name,
            email: entity.email,
            gender: entity.gender,
            address: entity.address,
            dob: entity.dob,
            classroom: {
                id: entity.classroom.id,
                name: entity.classroom.name,
                faculty: {
                    id: entity.classroom.faculty.id,
                    name: entity.classroom.faculty.name
                }
            }
        };
    }
}
