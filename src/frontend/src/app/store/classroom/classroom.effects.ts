import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { ClassroomService } from '../../service/classroom.service';
import * as ClassroomActions from './classroom.actions';

@Injectable()
export class ClassroomEffects {

    constructor(
        private actions$: Actions,
        private classroomService: ClassroomService
    ) { }

    loadClassrooms$ = createEffect(() =>
        this.actions$.pipe(
            ofType(ClassroomActions.loadClassrooms),
            mergeMap(() =>
                this.classroomService.getAllClassroom().pipe(
                    map(classrooms => ClassroomActions.loadClassroomsSuccess({ classrooms })),
                    catchError(error => of(ClassroomActions.loadClassroomsFailure({
                        error: error.error?.message || 'Failed to load classrooms'
                    })))
                )
            )
        )
    );

    addClassroom$ = createEffect(() =>
        this.actions$.pipe(
            ofType(ClassroomActions.addClassroom),
            mergeMap(action =>
                this.classroomService.addClassroom(action.classroom, action.facultyId).pipe(
                    map(classroom => ClassroomActions.addClassroomSuccess({ classroom })),
                    catchError(error => of(ClassroomActions.addClassroomFailure({
                        error: error.error?.message || 'Failed to add classroom'
                    })))
                )
            )
        )
    );

    updateClassroom$ = createEffect(() =>
        this.actions$.pipe(
            ofType(ClassroomActions.updateClassroom),
            mergeMap(action =>
                this.classroomService.updateClassroom(
                    action.classroomId,
                    action.name,
                    action.facultyId
                ).pipe(
                    map(classroom => ClassroomActions.updateClassroomSuccess({ classroom })),
                    catchError(error => of(ClassroomActions.updateClassroomFailure({
                        error: error.error?.message || 'Failed to update classroom'
                    })))
                )
            )
        )
    );

    deleteClassroom$ = createEffect(() =>
        this.actions$.pipe(
            ofType(ClassroomActions.deleteClassroom),
            mergeMap(action =>
                this.classroomService.deleteClassroom(action.classroomId).pipe(
                    map(() => ClassroomActions.deleteClassroomSuccess({ classroomId: action.classroomId })),
                    catchError(error => of(ClassroomActions.deleteClassroomFailure({
                        error: error.error?.message || 'Failed to delete classroom'
                    })))
                )
            )
        )
    );
}
