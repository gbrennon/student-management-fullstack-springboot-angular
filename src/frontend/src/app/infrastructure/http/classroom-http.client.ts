import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ClassroomEntity } from '../../domain/entities/classroom.entity';
import { FacultyEntity } from '../../domain/entities/faculty.entity';
import { Classroom } from '../../interface/classroom';

@Injectable({
    providedIn: 'root'
})
export class ClassroomHttpClient {
    private backendURL = 'http://localhost:8080/api/spring-boot';

    constructor(private http: HttpClient) { }

    getAll(): Observable<ClassroomEntity[]> {
        return this.http.get<Classroom[]>(`${this.backendURL}/classroom`).pipe(
            map(classrooms => classrooms.map(classroom => this.mapToEntity(classroom)))
        );
    }

    add(classroom: ClassroomEntity, facultyId: number): Observable<ClassroomEntity> {
        const classroomData = this.mapToInterface(classroom);
        return this.http.post<Classroom>(`${this.backendURL}/classroom/add/facultyId/${facultyId}`, classroomData).pipe(
            map(classroom => this.mapToEntity(classroom))
        );
    }

    delete(classroomId: number): Observable<void> {
        return this.http.delete<void>(`${this.backendURL}/classroom/delete/${classroomId}`);
    }

    update(classroomId: number, name: string, facultyId: number): Observable<ClassroomEntity> {
        const params = new HttpParams()
            .set('name', name)
            .set('facultyId', facultyId);

        return this.http.put<Classroom>(`${this.backendURL}/classroom/update/${classroomId}`, params).pipe(
            map(classroom => this.mapToEntity(classroom))
        );
    }

    private mapToEntity(classroom: Classroom): ClassroomEntity {
        const facultyEntity = FacultyEntity.create({
            id: classroom.faculty.id,
            name: classroom.faculty.name
        });

        return ClassroomEntity.create({
            id: classroom.id,
            name: classroom.name,
            faculty: facultyEntity
        });
    }

    private mapToInterface(entity: ClassroomEntity): Classroom {
        return {
            id: entity.id,
            name: entity.name,
            faculty: {
                id: entity.faculty.id,
                name: entity.faculty.name
            }
        };
    }
}
