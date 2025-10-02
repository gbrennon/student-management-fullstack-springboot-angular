import { createAction, props } from '@ngrx/store';
import { Faculty } from '../../interface/faculty';

// Load Faculties Actions
export const loadFaculties = createAction('[Faculty] Load Faculties');
export const loadFacultiesSuccess = createAction(
    '[Faculty] Load Faculties Success',
    props<{ faculties: Faculty[] }>()
);
export const loadFacultiesFailure = createAction(
    '[Faculty] Load Faculties Failure',
    props<{ error: string }>()
);

// Add Faculty Actions
export const addFaculty = createAction(
    '[Faculty] Add Faculty',
    props<{ faculty: Faculty }>()
);
export const addFacultySuccess = createAction(
    '[Faculty] Add Faculty Success',
    props<{ faculty: Faculty }>()
);
export const addFacultyFailure = createAction(
    '[Faculty] Add Faculty Failure',
    props<{ error: string }>()
);

// Update Faculty Actions
export const updateFaculty = createAction(
    '[Faculty] Update Faculty',
    props<{ faculty: Faculty }>()
);
export const updateFacultySuccess = createAction(
    '[Faculty] Update Faculty Success',
    props<{ faculty: Faculty }>()
);
export const updateFacultyFailure = createAction(
    '[Faculty] Update Faculty Failure',
    props<{ error: string }>()
);

// Delete Faculty Actions
export const deleteFaculty = createAction(
    '[Faculty] Delete Faculty',
    props<{ facultyId: number }>()
);
export const deleteFacultySuccess = createAction(
    '[Faculty] Delete Faculty Success',
    props<{ facultyId: number }>()
);
export const deleteFacultyFailure = createAction(
    '[Faculty] Delete Faculty Failure',
    props<{ error: string }>()
);

// Search Faculty Actions
export const searchFaculties = createAction(
    '[Faculty] Search Faculties',
    props<{ searchTerm: string }>()
);
export const clearSearch = createAction('[Faculty] Clear Search');

// Select Faculty Actions
export const selectFaculty = createAction(
    '[Faculty] Select Faculty',
    props<{ faculty: Faculty }>()
);
export const clearSelectedFaculty = createAction('[Faculty] Clear Selected Faculty');
