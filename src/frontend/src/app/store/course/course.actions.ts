import { createAction, props } from '@ngrx/store';
import { Course } from '../../interface/course';

// Load Courses Actions
export const loadCourses = createAction('[Course] Load Courses');
export const loadCoursesSuccess = createAction(
    '[Course] Load Courses Success',
    props<{ courses: Course[] }>()
);
export const loadCoursesFailure = createAction(
    '[Course] Load Courses Failure',
    props<{ error: string }>()
);

// Add Course Actions
export const addCourse = createAction(
    '[Course] Add Course',
    props<{ course: Course; facultyId: number }>()
);
export const addCourseSuccess = createAction(
    '[Course] Add Course Success',
    props<{ course: Course }>()
);
export const addCourseFailure = createAction(
    '[Course] Add Course Failure',
    props<{ error: string }>()
);

// Update Course Actions
export const updateCourse = createAction(
    '[Course] Update Course',
    props<{ courseId: number; name: string; facultyId: number }>()
);
export const updateCourseSuccess = createAction(
    '[Course] Update Course Success',
    props<{ course: Course }>()
);
export const updateCourseFailure = createAction(
    '[Course] Update Course Failure',
    props<{ error: string }>()
);

// Delete Course Actions
export const deleteCourse = createAction(
    '[Course] Delete Course',
    props<{ courseId: number }>()
);
export const deleteCourseSuccess = createAction(
    '[Course] Delete Course Success',
    props<{ courseId: number }>()
);
export const deleteCourseFailure = createAction(
    '[Course] Delete Course Failure',
    props<{ error: string }>()
);

// Search Course Actions
export const searchCourses = createAction(
    '[Course] Search Courses',
    props<{ searchTerm: string }>()
);
export const clearSearch = createAction('[Course] Clear Search');

// Select Course Actions
export const selectCourse = createAction(
    '[Course] Select Course',
    props<{ course: Course }>()
);
export const clearSelectedCourse = createAction('[Course] Clear Selected Course');
