import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { FacultyService } from '../../service/faculty.service';
import * as FacultyActions from './faculty.actions';

@Injectable()
export class FacultyEffects {

    constructor(
        private actions$: Actions,
        private facultyService: FacultyService
    ) { }

    loadFaculties$ = createEffect(() =>
        this.actions$.pipe(
            ofType(FacultyActions.loadFaculties),
            mergeMap(() =>
                this.facultyService.getAllFaculty().pipe(
                    map(faculties => FacultyActions.loadFacultiesSuccess({ faculties })),
                    catchError(error => of(FacultyActions.loadFacultiesFailure({
                        error: error.error?.message || 'Failed to load faculties'
                    })))
                )
            )
        )
    );

    addFaculty$ = createEffect(() =>
        this.actions$.pipe(
            ofType(FacultyActions.addFaculty),
            mergeMap(action =>
                this.facultyService.addFaculty(action.faculty).pipe(
                    map(faculty => FacultyActions.addFacultySuccess({ faculty })),
                    catchError(error => of(FacultyActions.addFacultyFailure({
                        error: error.error?.message || 'Failed to add faculty'
                    })))
                )
            )
        )
    );

    updateFaculty$ = createEffect(() =>
        this.actions$.pipe(
            ofType(FacultyActions.updateFaculty),
            mergeMap(action =>
                this.facultyService.updateFaculty(action.faculty).pipe(
                    map(faculty => FacultyActions.updateFacultySuccess({ faculty })),
                    catchError(error => of(FacultyActions.updateFacultyFailure({
                        error: error.error?.message || 'Failed to update faculty'
                    })))
                )
            )
        )
    );

    deleteFaculty$ = createEffect(() =>
        this.actions$.pipe(
            ofType(FacultyActions.deleteFaculty),
            mergeMap(action =>
                this.facultyService.deleteFaculty(action.facultyId).pipe(
                    map(() => FacultyActions.deleteFacultySuccess({ facultyId: action.facultyId })),
                    catchError(error => of(FacultyActions.deleteFacultyFailure({
                        error: error.error?.message || 'Failed to delete faculty'
                    })))
                )
            )
        )
    );
}
