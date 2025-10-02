import { createReducer, on } from '@ngrx/store';
import { StudentState, initialStudentState } from './student.state';
import * as StudentActions from './student.actions';

export const studentReducer = createReducer(
    initialStudentState,

    // Load Students
    on(StudentActions.loadStudents, (state) => ({
        ...state,
        loading: true,
        error: null
    })),
    on(StudentActions.loadStudentsSuccess, (state, { students }) => ({
        ...state,
        students,
        filteredStudents: students,
        loading: false,
        error: null
    })),
    on(StudentActions.loadStudentsFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error
    })),

    // Add Student
    on(StudentActions.addStudent, (state) => ({
        ...state,
        loading: true,
        error: null
    })),
    on(StudentActions.addStudentSuccess, (state, { student }) => {
        const updatedStudents = [...state.students, student];
        return {
            ...state,
            students: updatedStudents,
            filteredStudents: state.searchTerm
                ? filterStudents(updatedStudents, state.searchTerm)
                : updatedStudents,
            loading: false,
            error: null
        };
    }),
    on(StudentActions.addStudentFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error
    })),

    // Update Student
    on(StudentActions.updateStudent, (state) => ({
        ...state,
        loading: true,
        error: null
    })),
    on(StudentActions.updateStudentSuccess, (state, { student }) => {
        const updatedStudents = state.students.map(s =>
            s.id === student.id ? student : s
        );
        return {
            ...state,
            students: updatedStudents,
            filteredStudents: state.searchTerm
                ? filterStudents(updatedStudents, state.searchTerm)
                : updatedStudents,
            selectedStudent: state.selectedStudent?.id === student.id ? student : state.selectedStudent,
            loading: false,
            error: null
        };
    }),
    on(StudentActions.updateStudentFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error
    })),

    // Delete Student
    on(StudentActions.deleteStudent, (state) => ({
        ...state,
        loading: true,
        error: null
    })),
    on(StudentActions.deleteStudentSuccess, (state, { studentId }) => {
        const updatedStudents = state.students.filter(s => s.id !== studentId);
        return {
            ...state,
            students: updatedStudents,
            filteredStudents: state.searchTerm
                ? filterStudents(updatedStudents, state.searchTerm)
                : updatedStudents,
            selectedStudent: state.selectedStudent?.id === studentId ? null : state.selectedStudent,
            loading: false,
            error: null
        };
    }),
    on(StudentActions.deleteStudentFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error
    })),

    // Search Students
    on(StudentActions.searchStudents, (state, { searchTerm }) => ({
        ...state,
        searchTerm,
        filteredStudents: searchTerm
            ? filterStudents(state.students, searchTerm)
            : state.students
    })),
    on(StudentActions.clearSearch, (state) => ({
        ...state,
        searchTerm: '',
        filteredStudents: state.students
    })),

    // Select Student
    on(StudentActions.selectStudent, (state, { student }) => ({
        ...state,
        selectedStudent: student
    })),
    on(StudentActions.clearSelectedStudent, (state) => ({
        ...state,
        selectedStudent: null
    }))
);

// Helper function for filtering students
function filterStudents(students: any[], searchTerm: string): any[] {
    const term = searchTerm.toLowerCase();
    return students.filter(student =>
        student.name.toLowerCase().includes(term) ||
        student.email.toLowerCase().includes(term) ||
        student?.classroom?.name.toLowerCase().includes(term)
    );
}
