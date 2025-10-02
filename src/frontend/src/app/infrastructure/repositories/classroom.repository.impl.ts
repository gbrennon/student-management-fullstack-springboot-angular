import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ClassroomRepository } from '../../domain/repositories/classroom.repository';
import { ClassroomEntity } from '../../domain/entities/classroom.entity';
import { ClassroomHttpClient } from '../http/classroom-http.client';

@Injectable({
    providedIn: 'root'
})
export class ClassroomRepositoryImpl extends ClassroomRepository {
    constructor(private classroomHttpClient: ClassroomHttpClient) {
        super();
    }

    getAll(): Observable<ClassroomEntity[]> {
        return this.classroomHttpClient.getAll();
    }

    add(classroom: ClassroomEntity, facultyId: number): Observable<ClassroomEntity> {
        return this.classroomHttpClient.add(classroom, facultyId);
    }

    delete(classroomId: number): Observable<void> {
        return this.classroomHttpClient.delete(classroomId);
    }

    update(classroomId: number, name: string, facultyId: number): Observable<ClassroomEntity> {
        return this.classroomHttpClient.update(classroomId, name, facultyId);
    }
}
