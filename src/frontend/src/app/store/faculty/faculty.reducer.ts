import { createReducer, on } from '@ngrx/store';
import { FacultyState, initialFacultyState } from './faculty.state';
import * as FacultyActions from './faculty.actions';

export const facultyReducer = createReducer(
    initialFacultyState,

    // Load Faculties
    on(FacultyActions.loadFaculties, (state) => ({
        ...state,
        loading: true,
        error: null
    })),
    on(FacultyActions.loadFacultiesSuccess, (state, { faculties }) => ({
        ...state,
        faculties,
        filteredFaculties: faculties,
        loading: false,
        error: null
    })),
    on(FacultyActions.loadFacultiesFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error
    })),

    // Add Faculty
    on(FacultyActions.addFaculty, (state) => ({
        ...state,
        loading: true,
        error: null
    })),
    on(FacultyActions.addFacultySuccess, (state, { faculty }) => {
        const updatedFaculties = [...state.faculties, faculty];
        return {
            ...state,
            faculties: updatedFaculties,
            filteredFaculties: state.searchTerm
                ? filterFaculties(updatedFaculties, state.searchTerm)
                : updatedFaculties,
            loading: false,
            error: null
        };
    }),
    on(FacultyActions.addFacultyFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error
    })),

    // Update Faculty
    on(FacultyActions.updateFaculty, (state) => ({
        ...state,
        loading: true,
        error: null
    })),
    on(FacultyActions.updateFacultySuccess, (state, { faculty }) => {
        const updatedFaculties = state.faculties.map(f =>
            f.id === faculty.id ? faculty : f
        );
        return {
            ...state,
            faculties: updatedFaculties,
            filteredFaculties: state.searchTerm
                ? filterFaculties(updatedFaculties, state.searchTerm)
                : updatedFaculties,
            selectedFaculty: state.selectedFaculty?.id === faculty.id ? faculty : state.selectedFaculty,
            loading: false,
            error: null
        };
    }),
    on(FacultyActions.updateFacultyFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error
    })),

    // Delete Faculty
    on(FacultyActions.deleteFaculty, (state) => ({
        ...state,
        loading: true,
        error: null
    })),
    on(FacultyActions.deleteFacultySuccess, (state, { facultyId }) => {
        const updatedFaculties = state.faculties.filter(f => f.id !== facultyId);
        return {
            ...state,
            faculties: updatedFaculties,
            filteredFaculties: state.searchTerm
                ? filterFaculties(updatedFaculties, state.searchTerm)
                : updatedFaculties,
            selectedFaculty: state.selectedFaculty?.id === facultyId ? null : state.selectedFaculty,
            loading: false,
            error: null
        };
    }),
    on(FacultyActions.deleteFacultyFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error
    })),

    // Search Faculties
    on(FacultyActions.searchFaculties, (state, { searchTerm }) => ({
        ...state,
        searchTerm,
        filteredFaculties: searchTerm
            ? filterFaculties(state.faculties, searchTerm)
            : state.faculties
    })),
    on(FacultyActions.clearSearch, (state) => ({
        ...state,
        searchTerm: '',
        filteredFaculties: state.faculties
    })),

    // Select Faculty
    on(FacultyActions.selectFaculty, (state, { faculty }) => ({
        ...state,
        selectedFaculty: faculty
    })),
    on(FacultyActions.clearSelectedFaculty, (state) => ({
        ...state,
        selectedFaculty: null
    }))
);

// Helper function for filtering faculties
function filterFaculties(faculties: any[], searchTerm: string): any[] {
    const term = searchTerm.toLowerCase();
    return faculties.filter(faculty =>
        faculty.name.toLowerCase().includes(term)
    );
}
