import { Observable } from 'rxjs';
import { StudentEntity } from '../entities/student.entity';
import { StudentRepository } from '../repositories/student.repository';
import { Gender } from '../../enum/gender.enum';

export class GetAllStudentsUseCase {
    constructor(private studentRepository: StudentRepository) { }

    execute(): Observable<StudentEntity[]> {
        return this.studentRepository.getAll();
    }
}

export class AddStudentUseCase {
    constructor(private studentRepository: StudentRepository) { }

    execute(student: StudentEntity, classroomId: number): Observable<StudentEntity> {
        if (!student.isValid()) {
            throw new Error('Invalid student data');
        }
        return this.studentRepository.add(student, classroomId);
    }
}

export class DeleteStudentUseCase {
    constructor(private studentRepository: StudentRepository) { }

    execute(studentId: number): Observable<void> {
        if (!studentId || studentId <= 0) {
            throw new Error('Invalid student ID');
        }
        return this.studentRepository.delete(studentId);
    }
}

export class UpdateStudentUseCase {
    constructor(private studentRepository: StudentRepository) { }

    execute(
        studentId: number,
        name: string,
        email: string,
        gender: Gender,
        dob: Date,
        classroomId: number
    ): Observable<StudentEntity> {
        if (!studentId || studentId <= 0) {
            throw new Error('Invalid student ID');
        }
        if (!name || !email || !email.includes('@')) {
            throw new Error('Invalid student data');
        }
        return this.studentRepository.update(studentId, name, email, gender, dob, classroomId);
    }
}

export class SearchStudentsUseCase {
    execute(students: StudentEntity[], searchTerm: string): StudentEntity[] {
        if (!searchTerm || searchTerm.trim() === '') {
            return students;
        }

        const term = searchTerm.toLowerCase();
        return students.filter(student =>
            student.name.toLowerCase().includes(term) ||
            student.email.toLowerCase().includes(term) ||
            student.classroom.name.toLowerCase().includes(term)
        );
    }
}
