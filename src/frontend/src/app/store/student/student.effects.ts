import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { StudentService } from '../../service/student.service';
import * as StudentActions from './student.actions';

@Injectable()
export class StudentEffects {

    constructor(
        private actions$: Actions,
        private studentService: StudentService
    ) { }

    loadStudents$ = createEffect(() =>
        this.actions$.pipe(
            ofType(StudentActions.loadStudents),
            mergeMap(() =>
                this.studentService.getAllStudent().pipe(
                    map(students => StudentActions.loadStudentsSuccess({ students })),
                    catchError(error => of(StudentActions.loadStudentsFailure({
                        error: error.error?.message || 'Failed to load students'
                    })))
                )
            )
        )
    );

    addStudent$ = createEffect(() =>
        this.actions$.pipe(
            ofType(StudentActions.addStudent),
            mergeMap(action =>
                this.studentService.addStudent(action.student, action.classroomId).pipe(
                    map(student => StudentActions.addStudentSuccess({ student })),
                    catchError(error => of(StudentActions.addStudentFailure({
                        error: error.error?.message || 'Failed to add student'
                    })))
                )
            )
        )
    );

    updateStudent$ = createEffect(() =>
        this.actions$.pipe(
            ofType(StudentActions.updateStudent),
            mergeMap(action =>
                this.studentService.updateStudent(
                    action.studentId,
                    action.name,
                    action.email,
                    action.gender,
                    action.dob,
                    action.classroomId
                ).pipe(
                    map(student => StudentActions.updateStudentSuccess({ student })),
                    catchError(error => of(StudentActions.updateStudentFailure({
                        error: error.error?.message || 'Failed to update student'
                    })))
                )
            )
        )
    );

    deleteStudent$ = createEffect(() =>
        this.actions$.pipe(
            ofType(StudentActions.deleteStudent),
            mergeMap(action =>
                this.studentService.deleteStudent(action.studentId).pipe(
                    map(() => StudentActions.deleteStudentSuccess({ studentId: action.studentId })),
                    catchError(error => of(StudentActions.deleteStudentFailure({
                        error: error.error?.message || 'Failed to delete student'
                    })))
                )
            )
        )
    );
}
