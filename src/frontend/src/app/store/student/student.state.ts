import { Student } from '../../interface/student';

export interface StudentState {
    students: Student[];
    filteredStudents: Student[];
    selectedStudent: Student | null;
    loading: boolean;
    error: string | null;
    searchTerm: string;
}

export const initialStudentState: StudentState = {
    students: [],
    filteredStudents: [],
    selectedStudent: null,
    loading: false,
    error: null,
    searchTerm: ''
};
