import { Component, OnInit, OnDestroy } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { Faculty } from 'src/app/interface/faculty';
import { AppState } from 'src/app/store/app.state';

// Faculty store imports
import * as FacultyActions from 'src/app/store/faculty/faculty.actions';
import * as FacultySelectors from 'src/app/store/faculty/faculty.selectors';

@Component({
  selector: 'app-faculty',
  templateUrl: './faculty.component.html',
  styleUrls: ['./faculty.component.css']
})
export class FacultyComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  // Observables for reactive data
  public listFaculty$: Observable<Faculty[]>;
  public selectedFaculty$: Observable<Faculty | null>;
  public loading$: Observable<boolean>;
  public error$: Observable<string | null>;

  // Local properties
  public faculty: Faculty | null = null;

  constructor(private store: Store<AppState>) {
    // Initialize observables
    this.listFaculty$ = this.store.select(FacultySelectors.selectFilteredFaculties);
    this.selectedFaculty$ = this.store.select(FacultySelectors.selectSelectedFaculty);
    this.loading$ = this.store.select(FacultySelectors.selectFacultyLoading);
    this.error$ = this.store.select(FacultySelectors.selectFacultyError);
  }

  ngOnInit(): void {
    // Dispatch action to load data
    this.store.dispatch(FacultyActions.loadFaculties());

    // Subscribe to selected faculty changes
    this.selectedFaculty$.pipe(takeUntil(this.destroy$)).subscribe(faculty => {
      this.faculty = faculty;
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

  public getFaculty(faculty: Faculty): void {
    this.store.dispatch(FacultyActions.selectFaculty({ faculty }));
  }

  public addFaculty(addForm: NgForm): void {
    document.getElementById('add-faculty-close')?.click();
    this.store.dispatch(FacultyActions.addFaculty({ faculty: addForm.value }));
    addForm.reset();
  }

  public onDeleteFaculty(facultyId: number): void {
    document.getElementById('btn-no-delete')?.click();
    this.store.dispatch(FacultyActions.deleteFaculty({ facultyId }));
  }

  public onUpdateFaculty(faculty: Faculty): void {
    document.getElementById('btn-edit-close')?.click();
    this.store.dispatch(FacultyActions.updateFaculty({ faculty }));
  }

  public searchFaculty(input: string): void {
    if (input && input.trim()) {
      this.store.dispatch(FacultyActions.searchFaculties({ searchTerm: input.trim() }));
    } else {
      this.store.dispatch(FacultyActions.clearSearch());
    }
  }
}
