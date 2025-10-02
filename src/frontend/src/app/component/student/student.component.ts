import { Component, OnInit, OnDestroy } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { Gender } from 'src/app/enum/gender.enum';
import { Classroom } from 'src/app/interface/classroom';
import { Student } from 'src/app/interface/student';
import { AppState } from 'src/app/store/app.state';

// Student store imports
import * as StudentActions from 'src/app/store/student/student.actions';
import * as StudentSelectors from 'src/app/store/student/student.selectors';

// Classroom store imports
import * as ClassroomActions from 'src/app/store/classroom/classroom.actions';
import * as ClassroomSelectors from 'src/app/store/classroom/classroom.selectors';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.css']
})
export class StudentComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  // Observables for reactive data
  public listClassroom$: Observable<Classroom[]>;
  public listStudent$: Observable<Student[]>;
  public selectedStudent$: Observable<Student | null>;
  public loading$: Observable<boolean>;
  public error$: Observable<string | null>;

  // Local properties
  public student: Student | null = null;

  //convert enum like JS object
  keys = Object.keys;
  genders = Gender;

  constructor(private store: Store<AppState>) {
    // Initialize observables
    this.listClassroom$ = this.store.select(ClassroomSelectors.selectAllClassrooms);
    this.listStudent$ = this.store.select(StudentSelectors.selectFilteredStudents);
    this.selectedStudent$ = this.store.select(StudentSelectors.selectSelectedStudent);
    this.loading$ = this.store.select(StudentSelectors.selectStudentLoading);
    this.error$ = this.store.select(StudentSelectors.selectStudentError);
  }

  ngOnInit(): void {
    // Dispatch actions to load data
    this.store.dispatch(StudentActions.loadStudents());
    this.store.dispatch(ClassroomActions.loadClassrooms());

    // Subscribe to selected student changes
    this.selectedStudent$.pipe(takeUntil(this.destroy$)).subscribe(student => {
      this.student = student;
    });

    // Subscribe to errors and show alerts
    this.error$.pipe(takeUntil(this.destroy$)).subscribe(error => {
      if (error) {
        alert(error);
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  public getStudent(student: Student): void {
    this.store.dispatch(StudentActions.selectStudent({ student }));
  }

  public addStudent(addForm: NgForm): void {
    document.getElementById('add-student-close')?.click();
    this.store.dispatch(StudentActions.addStudent({
      student: addForm.value,
      classroomId: addForm.value.classroomId
    }));
    addForm.reset();
  }

  public deleteStudent(studentId: number): void {
    document.getElementById('btn-no-delete')?.click();
    this.store.dispatch(StudentActions.deleteStudent({ studentId }));
  }

  public updateStudent(updateForm: NgForm): void {
    document.getElementById('btn-edit-close')?.click();
    this.store.dispatch(StudentActions.updateStudent({
      studentId: updateForm.value.id,
      name: updateForm.value.name,
      email: updateForm.value.email,
      gender: updateForm.value.gender,
      dob: updateForm.value.dob,
      classroomId: updateForm.value.classroomId
    }));
  }

  public searchStudent(input: string): void {
    if (input && input.trim()) {
      this.store.dispatch(StudentActions.searchStudents({ searchTerm: input.trim() }));
    } else {
      this.store.dispatch(StudentActions.clearSearch());
    }
  }
}
