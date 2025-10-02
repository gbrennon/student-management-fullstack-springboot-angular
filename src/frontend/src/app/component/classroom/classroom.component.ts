import { Component, OnInit, OnDestroy } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { Classroom } from 'src/app/interface/classroom';
import { Faculty } from 'src/app/interface/faculty';
import { AppState } from 'src/app/store/app.state';

// Classroom store imports
import * as ClassroomActions from 'src/app/store/classroom/classroom.actions';
import * as ClassroomSelectors from 'src/app/store/classroom/classroom.selectors';

// Faculty store imports
import * as FacultyActions from 'src/app/store/faculty/faculty.actions';
import * as FacultySelectors from 'src/app/store/faculty/faculty.selectors';

@Component({
  selector: 'app-classroom',
  templateUrl: './classroom.component.html',
  styleUrls: ['./classroom.component.css']
})
export class ClassroomComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  // Observables for reactive data
  public listClassroom$: Observable<Classroom[]>;
  public listFaculty$: Observable<Faculty[]>;
  public selectedClassroom$: Observable<Classroom | null>;
  public loading$: Observable<boolean>;
  public error$: Observable<string | null>;

  // Local properties
  public classroom: Classroom | null = null;

  constructor(private store: Store<AppState>) {
    // Initialize observables
    this.listClassroom$ = this.store.select(ClassroomSelectors.selectFilteredClassrooms);
    this.listFaculty$ = this.store.select(FacultySelectors.selectAllFaculties);
    this.selectedClassroom$ = this.store.select(ClassroomSelectors.selectSelectedClassroom);
    this.loading$ = this.store.select(ClassroomSelectors.selectClassroomLoading);
    this.error$ = this.store.select(ClassroomSelectors.selectClassroomError);
  }

  ngOnInit(): void {
    // Dispatch actions to load data
    this.store.dispatch(ClassroomActions.loadClassrooms());
    this.store.dispatch(FacultyActions.loadFaculties());

    // Subscribe to selected classroom changes
    this.selectedClassroom$.pipe(takeUntil(this.destroy$)).subscribe(classroom => {
      this.classroom = classroom;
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

  public getClassroom(classroom: Classroom): void {
    this.store.dispatch(ClassroomActions.selectClassroom({ classroom }));
  }

  public addClassroom(addForm: NgForm): void {
    document.getElementById('add-classroom-close')?.click();
    this.store.dispatch(ClassroomActions.addClassroom({
      classroom: addForm.value,
      facultyId: addForm.value.facultyId
    }));
    addForm.reset();
  }

  public deleteClassroom(classroomId: number): void {
    document.getElementById('btn-no-delete')?.click();
    this.store.dispatch(ClassroomActions.deleteClassroom({ classroomId }));
  }

  public updateClassroom(updateForm: NgForm): void {
    document.getElementById('btn-edit-close')?.click();
    this.store.dispatch(ClassroomActions.updateClassroom({
      classroomId: updateForm.value.id,
      name: updateForm.value.name,
      facultyId: updateForm.value.facultyId
    }));
  }

  public searchClassroom(input: string): void {
    if (input && input.trim()) {
      this.store.dispatch(ClassroomActions.searchClassrooms({ searchTerm: input.trim() }));
    } else {
      this.store.dispatch(ClassroomActions.clearSearch());
    }
  }
}
