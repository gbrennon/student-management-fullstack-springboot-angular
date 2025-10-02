import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { StudentEntity } from '../../domain/entities/student.entity';
import { StudentRepository } from '../../domain/repositories/student.repository';
import { Gender } from '../../enum/gender.enum';
import {
    GetAllStudentsUseCase,
    AddStudentUseCase,
    DeleteStudentUseCase,
    UpdateStudentUseCase,
    SearchStudentsUseCase
} from '../../domain/use-cases/student.use-cases';

@Injectable({
    providedIn: 'root'
})
export class StudentUseCasesService {
    private getAllStudentsUseCase: GetAllStudentsUseCase;
    private addStudentUseCase: AddStudentUseCase;
    private deleteStudentUseCase: DeleteStudentUseCase;
    private updateStudentUseCase: UpdateStudentUseCase;
    private searchStudentsUseCase: SearchStudentsUseCase;

    constructor(private studentRepository: StudentRepository) {
        this.getAllStudentsUseCase = new GetAllStudentsUseCase(studentRepository);
        this.addStudentUseCase = new AddStudentUseCase(studentRepository);
        this.deleteStudentUseCase = new DeleteStudentUseCase(studentRepository);
        this.updateStudentUseCase = new UpdateStudentUseCase(studentRepository);
        this.searchStudentsUseCase = new SearchStudentsUseCase();
    }

    getAllStudents(): Observable<StudentEntity[]> {
        return this.getAllStudentsUseCase.execute();
    }

    addStudent(student: StudentEntity, classroomId: number): Observable<StudentEntity> {
        return this.addStudentUseCase.execute(student, classroomId);
    }

    deleteStudent(studentId: number): Observable<void> {
        return this.deleteStudentUseCase.execute(studentId);
    }

    updateStudent(
        studentId: number,
        name: string,
        email: string,
        gender: Gender,
        dob: Date,
        classroomId: number
    ): Observable<StudentEntity> {
        return this.updateStudentUseCase.execute(studentId, name, email, gender, dob, classroomId);
    }

    searchStudents(students: StudentEntity[], searchTerm: string): StudentEntity[] {
        return this.searchStudentsUseCase.execute(students, searchTerm);
    }
}
