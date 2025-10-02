import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { StudentEntity } from '../../domain/entities/student.entity';
import { ClassroomEntity } from '../../domain/entities/classroom.entity';
import { StudentUseCasesService } from '../../application/use-cases/student-use-cases.service';
import { ClassroomRepository } from '../../domain/repositories/classroom.repository';
import { Gender } from '../../enum/gender.enum';

@Injectable({
    providedIn: 'root'
})
export class StudentPresenter {
    private studentsSubject = new BehaviorSubject<StudentEntity[]>([]);
    private classroomsSubject = new BehaviorSubject<ClassroomEntity[]>([]);
    private loadingSubject = new BehaviorSubject<boolean>(false);
    private errorSubject = new BehaviorSubject<string | null>(null);

    public students$ = this.studentsSubject.asObservable();
    public classrooms$ = this.classroomsSubject.asObservable();
    public loading$ = this.loadingSubject.asObservable();
    public error$ = this.errorSubject.asObservable();

    constructor(
        private studentUseCases: StudentUseCasesService,
        private classroomRepository: ClassroomRepository
    ) { }

    loadStudents(): void {
        this.loadingSubject.next(true);
        this.errorSubject.next(null);

        this.studentUseCases.getAllStudents().subscribe({
            next: (students) => {
                this.studentsSubject.next(students);
                this.loadingSubject.next(false);
            },
            error: (error) => {
                this.errorSubject.next(error.error?.message || 'Failed to load students');
                this.loadingSubject.next(false);
            }
        });
    }

    loadClassrooms(): void {
        this.classroomRepository.getAll().subscribe({
            next: (classrooms) => {
                this.classroomsSubject.next(classrooms);
            },
            error: (error) => {
                this.errorSubject.next(error.error?.message || 'Failed to load classrooms');
            }
        });
    }

    addStudent(studentData: any, classroomId: number): void {
        this.loadingSubject.next(true);
        this.errorSubject.next(null);

        const classroom = this.classroomsSubject.value.find(c => c.id === classroomId);
        if (!classroom) {
            this.errorSubject.next('Invalid classroom selected');
            this.loadingSubject.next(false);
            return;
        }

        const student = StudentEntity.create({
            id: 0, // Will be set by backend
            name: studentData.name,
            email: studentData.email,
            gender: studentData.gender,
            address: studentData.address,
            dob: new Date(studentData.dob),
            classroom: classroom
        });

        this.studentUseCases.addStudent(student, classroomId).subscribe({
            next: (newStudent) => {
                const currentStudents = this.studentsSubject.value;
                this.studentsSubject.next([...currentStudents, newStudent]);
                this.loadingSubject.next(false);
            },
            error: (error) => {
                this.errorSubject.next(error.error?.message || 'Failed to add student');
                this.loadingSubject.next(false);
            }
        });
    }

    deleteStudent(studentId: number): void {
        this.loadingSubject.next(true);
        this.errorSubject.next(null);

        this.studentUseCases.deleteStudent(studentId).subscribe({
            next: () => {
                const currentStudents = this.studentsSubject.value;
                const updatedStudents = currentStudents.filter(s => s.id !== studentId);
                this.studentsSubject.next(updatedStudents);
                this.loadingSubject.next(false);
            },
            error: (error) => {
                this.errorSubject.next(error.error?.message || 'Failed to delete student');
                this.loadingSubject.next(false);
            }
        });
    }

    updateStudent(
        studentId: number,
        name: string,
        email: string,
        gender: Gender,
        dob: Date,
        classroomId: number
    ): void {
        this.loadingSubject.next(true);
        this.errorSubject.next(null);

        this.studentUseCases.updateStudent(studentId, name, email, gender, dob, classroomId).subscribe({
            next: (updatedStudent) => {
                const currentStudents = this.studentsSubject.value;
                const updatedStudents = currentStudents.map(s =>
                    s.id === studentId ? updatedStudent : s
                );
                this.studentsSubject.next(updatedStudents);
                this.loadingSubject.next(false);
            },
            error: (error) => {
                this.errorSubject.next(error.error?.message || 'Failed to update student');
                this.loadingSubject.next(false);
            }
        });
    }

    searchStudents(searchTerm: string): void {
        if (!searchTerm || searchTerm.trim() === '') {
            this.loadStudents();
            return;
        }

        const allStudents = this.studentsSubject.value;
        const filteredStudents = this.studentUseCases.searchStudents(allStudents, searchTerm);
        this.studentsSubject.next(filteredStudents);
    }

    clearError(): void {
        this.errorSubject.next(null);
    }
}
