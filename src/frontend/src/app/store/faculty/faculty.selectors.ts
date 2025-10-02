import { createFeatureSelector, createSelector } from '@ngrx/store';
import { FacultyState } from './faculty.state';

export const selectFacultyState = createFeatureSelector<FacultyState>('faculty');

export const selectAllFaculties = createSelector(
    selectFacultyState,
    (state: FacultyState) => state.faculties
);

export const selectFilteredFaculties = createSelector(
    selectFacultyState,
    (state: FacultyState) => state.filteredFaculties
);

export const selectSelectedFaculty = createSelector(
    selectFacultyState,
    (state: FacultyState) => state.selectedFaculty
);

export const selectFacultyLoading = createSelector(
    selectFacultyState,
    (state: FacultyState) => state.loading
);

export const selectFacultyError = createSelector(
    selectFacultyState,
    (state: FacultyState) => state.error
);

export const selectFacultySearchTerm = createSelector(
    selectFacultyState,
    (state: FacultyState) => state.searchTerm
);

export const selectFacultyById = (id: number) => createSelector(
    selectAllFaculties,
    (faculties) => faculties.find(faculty => faculty.id === id)
);
