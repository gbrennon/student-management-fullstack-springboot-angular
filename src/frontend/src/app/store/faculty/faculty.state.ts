import { Faculty } from '../../interface/faculty';

export interface FacultyState {
    faculties: Faculty[];
    filteredFaculties: Faculty[];
    selectedFaculty: Faculty | null;
    loading: boolean;
    error: string | null;
    searchTerm: string;
}

export const initialFacultyState: FacultyState = {
    faculties: [],
    filteredFaculties: [],
    selectedFaculty: null,
    loading: false,
    error: null,
    searchTerm: ''
};
