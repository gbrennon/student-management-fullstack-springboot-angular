import { createReducer, on } from '@ngrx/store';
import { ClassroomState, initialClassroomState } from './classroom.state';
import * as ClassroomActions from './classroom.actions';

export const classroomReducer = createReducer(
    initialClassroomState,

    // Load Classrooms
    on(ClassroomActions.loadClassrooms, (state) => ({
        ...state,
        loading: true,
        error: null
    })),
    on(ClassroomActions.loadClassroomsSuccess, (state, { classrooms }) => ({
        ...state,
        classrooms,
        filteredClassrooms: classrooms,
        loading: false,
        error: null
    })),
    on(ClassroomActions.loadClassroomsFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error
    })),

    // Add Classroom
    on(ClassroomActions.addClassroom, (state) => ({
        ...state,
        loading: true,
        error: null
    })),
    on(ClassroomActions.addClassroomSuccess, (state, { classroom }) => {
        const updatedClassrooms = [...state.classrooms, classroom];
        return {
            ...state,
            classrooms: updatedClassrooms,
            filteredClassrooms: state.searchTerm
                ? filterClassrooms(updatedClassrooms, state.searchTerm)
                : updatedClassrooms,
            loading: false,
            error: null
        };
    }),
    on(ClassroomActions.addClassroomFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error
    })),

    // Update Classroom
    on(ClassroomActions.updateClassroom, (state) => ({
        ...state,
        loading: true,
        error: null
    })),
    on(ClassroomActions.updateClassroomSuccess, (state, { classroom }) => {
        const updatedClassrooms = state.classrooms.map(c =>
            c.id === classroom.id ? classroom : c
        );
        return {
            ...state,
            classrooms: updatedClassrooms,
            filteredClassrooms: state.searchTerm
                ? filterClassrooms(updatedClassrooms, state.searchTerm)
                : updatedClassrooms,
            selectedClassroom: state.selectedClassroom?.id === classroom.id ? classroom : state.selectedClassroom,
            loading: false,
            error: null
        };
    }),
    on(ClassroomActions.updateClassroomFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error
    })),

    // Delete Classroom
    on(ClassroomActions.deleteClassroom, (state) => ({
        ...state,
        loading: true,
        error: null
    })),
    on(ClassroomActions.deleteClassroomSuccess, (state, { classroomId }) => {
        const updatedClassrooms = state.classrooms.filter(c => c.id !== classroomId);
        return {
            ...state,
            classrooms: updatedClassrooms,
            filteredClassrooms: state.searchTerm
                ? filterClassrooms(updatedClassrooms, state.searchTerm)
                : updatedClassrooms,
            selectedClassroom: state.selectedClassroom?.id === classroomId ? null : state.selectedClassroom,
            loading: false,
            error: null
        };
    }),
    on(ClassroomActions.deleteClassroomFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error
    })),

    // Search Classrooms
    on(ClassroomActions.searchClassrooms, (state, { searchTerm }) => ({
        ...state,
        searchTerm,
        filteredClassrooms: searchTerm
            ? filterClassrooms(state.classrooms, searchTerm)
            : state.classrooms
    })),
    on(ClassroomActions.clearSearch, (state) => ({
        ...state,
        searchTerm: '',
        filteredClassrooms: state.classrooms
    })),

    // Select Classroom
    on(ClassroomActions.selectClassroom, (state, { classroom }) => ({
        ...state,
        selectedClassroom: classroom
    })),
    on(ClassroomActions.clearSelectedClassroom, (state) => ({
        ...state,
        selectedClassroom: null
    }))
);

// Helper function for filtering classrooms
function filterClassrooms(classrooms: any[], searchTerm: string): any[] {
    const term = searchTerm.toLowerCase();
    return classrooms.filter(classroom =>
        classroom.name.toLowerCase().includes(term) ||
        classroom?.faculty?.name.toLowerCase().includes(term)
    );
}
