import { createFeatureSelector, createSelector } from '@ngrx/store';
import { StudentState } from './student.state';

export const selectStudentState = createFeatureSelector<StudentState>('student');

export const selectAllStudents = createSelector(
    selectStudentState,
    (state: StudentState) => state.students
);

export const selectFilteredStudents = createSelector(
    selectStudentState,
    (state: StudentState) => state.filteredStudents
);

export const selectSelectedStudent = createSelector(
    selectStudentState,
    (state: StudentState) => state.selectedStudent
);

export const selectStudentLoading = createSelector(
    selectStudentState,
    (state: StudentState) => state.loading
);

export const selectStudentError = createSelector(
    selectStudentState,
    (state: StudentState) => state.error
);

export const selectSearchTerm = createSelector(
    selectStudentState,
    (state: StudentState) => state.searchTerm
);

export const selectStudentById = (id: number) => createSelector(
    selectAllStudents,
    (students) => students.find(student => student.id === id)
);
