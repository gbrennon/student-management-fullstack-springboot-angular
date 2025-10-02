import { createAction, props } from '@ngrx/store';
import { Classroom } from '../../interface/classroom';

// Load Classrooms Actions
export const loadClassrooms = createAction('[Classroom] Load Classrooms');
export const loadClassroomsSuccess = createAction(
    '[Classroom] Load Classrooms Success',
    props<{ classrooms: Classroom[] }>()
);
export const loadClassroomsFailure = createAction(
    '[Classroom] Load Classrooms Failure',
    props<{ error: string }>()
);

// Add Classroom Actions
export const addClassroom = createAction(
    '[Classroom] Add Classroom',
    props<{ classroom: Classroom; facultyId: number }>()
);
export const addClassroomSuccess = createAction(
    '[Classroom] Add Classroom Success',
    props<{ classroom: Classroom }>()
);
export const addClassroomFailure = createAction(
    '[Classroom] Add Classroom Failure',
    props<{ error: string }>()
);

// Update Classroom Actions
export const updateClassroom = createAction(
    '[Classroom] Update Classroom',
    props<{ classroomId: number; name: string; facultyId: number }>()
);
export const updateClassroomSuccess = createAction(
    '[Classroom] Update Classroom Success',
    props<{ classroom: Classroom }>()
);
export const updateClassroomFailure = createAction(
    '[Classroom] Update Classroom Failure',
    props<{ error: string }>()
);

// Delete Classroom Actions
export const deleteClassroom = createAction(
    '[Classroom] Delete Classroom',
    props<{ classroomId: number }>()
);
export const deleteClassroomSuccess = createAction(
    '[Classroom] Delete Classroom Success',
    props<{ classroomId: number }>()
);
export const deleteClassroomFailure = createAction(
    '[Classroom] Delete Classroom Failure',
    props<{ error: string }>()
);

// Search Classroom Actions
export const searchClassrooms = createAction(
    '[Classroom] Search Classrooms',
    props<{ searchTerm: string }>()
);
export const clearSearch = createAction('[Classroom] Clear Search');

// Select Classroom Actions
export const selectClassroom = createAction(
    '[Classroom] Select Classroom',
    props<{ classroom: Classroom }>()
);
export const clearSelectedClassroom = createAction('[Classroom] Clear Selected Classroom');
