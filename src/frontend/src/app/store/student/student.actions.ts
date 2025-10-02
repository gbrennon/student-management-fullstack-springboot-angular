import { createAction, props } from '@ngrx/store';
import { Student } from '../../interface/student';
import { Gender } from '../../enum/gender.enum';

// Load Students Actions
export const loadStudents = createAction('[Student] Load Students');
export const loadStudentsSuccess = createAction(
    '[Student] Load Students Success',
    props<{ students: Student[] }>()
);
export const loadStudentsFailure = createAction(
    '[Student] Load Students Failure',
    props<{ error: string }>()
);

// Add Student Actions
export const addStudent = createAction(
    '[Student] Add Student',
    props<{ student: Student; classroomId: number }>()
);
export const addStudentSuccess = createAction(
    '[Student] Add Student Success',
    props<{ student: Student }>()
);
export const addStudentFailure = createAction(
    '[Student] Add Student Failure',
    props<{ error: string }>()
);

// Update Student Actions
export const updateStudent = createAction(
    '[Student] Update Student',
    props<{
        studentId: number;
        name: string;
        email: string;
        gender: Gender;
        dob: Date;
        classroomId: number
    }>()
);
export const updateStudentSuccess = createAction(
    '[Student] Update Student Success',
    props<{ student: Student }>()
);
export const updateStudentFailure = createAction(
    '[Student] Update Student Failure',
    props<{ error: string }>()
);

// Delete Student Actions
export const deleteStudent = createAction(
    '[Student] Delete Student',
    props<{ studentId: number }>()
);
export const deleteStudentSuccess = createAction(
    '[Student] Delete Student Success',
    props<{ studentId: number }>()
);
export const deleteStudentFailure = createAction(
    '[Student] Delete Student Failure',
    props<{ error: string }>()
);

// Search Student Actions
export const searchStudents = createAction(
    '[Student] Search Students',
    props<{ searchTerm: string }>()
);
export const clearSearch = createAction('[Student] Clear Search');

// Select Student Actions
export const selectStudent = createAction(
    '[Student] Select Student',
    props<{ student: Student }>()
);
export const clearSelectedStudent = createAction('[Student] Clear Selected Student');
