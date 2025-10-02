import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ClassroomState } from './classroom.state';

export const selectClassroomState = createFeatureSelector<ClassroomState>('classroom');

export const selectAllClassrooms = createSelector(
    selectClassroomState,
    (state: ClassroomState) => state.classrooms
);

export const selectFilteredClassrooms = createSelector(
    selectClassroomState,
    (state: ClassroomState) => state.filteredClassrooms
);

export const selectSelectedClassroom = createSelector(
    selectClassroomState,
    (state: ClassroomState) => state.selectedClassroom
);

export const selectClassroomLoading = createSelector(
    selectClassroomState,
    (state: ClassroomState) => state.loading
);

export const selectClassroomError = createSelector(
    selectClassroomState,
    (state: ClassroomState) => state.error
);

export const selectClassroomSearchTerm = createSelector(
    selectClassroomState,
    (state: ClassroomState) => state.searchTerm
);

export const selectClassroomById = (id: number) => createSelector(
    selectAllClassrooms,
    (classrooms) => classrooms.find(classroom => classroom.id === id)
);
