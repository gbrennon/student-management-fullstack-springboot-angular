import { Component, OnInit, OnDestroy } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Gender } from '../../../enum/gender.enum';
import { StudentEntity } from '../../../domain/entities/student.entity';
import { ClassroomEntity } from '../../../domain/entities/classroom.entity';
import { StudentPresenter } from '../../presenters/student.presenter';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.css']
})
export class StudentComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  public listClassroom: ClassroomEntity[] = [];
  public listStudent: StudentEntity[] = [];
  public student: StudentEntity | null = null;
  public loading = false;
  public error: string | null = null;

  // Convert enum like JS object
  keys = Object.keys;
  genders = Gender;

  constructor(private studentPresenter: StudentPresenter) { }

  ngOnInit(): void {
    this.subscribeToPresenterState();
    this.studentPresenter.loadStudents();
    this.studentPresenter.loadClassrooms();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private subscribeToPresenterState(): void {
    this.studentPresenter.students$
      .pipe(takeUntil(this.destroy$))
      .subscribe(students => {
        this.listStudent = students;
      });

    this.studentPresenter.classrooms$
      .pipe(takeUntil(this.destroy$))
      .subscribe(classrooms => {
        this.listClassroom = classrooms;
      });

    this.studentPresenter.loading$
      .pipe(takeUntil(this.destroy$))
      .subscribe(loading => {
        this.loading = loading;
      });

    this.studentPresenter.error$
      .pipe(takeUntil(this.destroy$))
      .subscribe(error => {
        this.error = error;
        if (error) {
          alert(error);
          this.studentPresenter.clearError();
        }
      });
  }

  public getStudent(student: StudentEntity): void {
    this.student = student;
  }

  public addStudent(addForm: NgForm): void {
    if (addForm.valid) {
      document.getElementById('add-student-close')?.click();
      this.studentPresenter.addStudent(addForm.value, addForm.value.classroomId);
      addForm.reset();
    }
  }

  public deleteStudent(studentId: number): void {
    document.getElementById('btn-no-delete')?.click();
    this.studentPresenter.deleteStudent(studentId);
  }

  public updateStudent(updateForm: NgForm): void {
    if (updateForm.valid) {
      document.getElementById('btn-edit-close')?.click();
      this.studentPresenter.updateStudent(
        updateForm.value.id,
        updateForm.value.name,
        updateForm.value.email,
        updateForm.value.gender,
        new Date(updateForm.value.dob),
        updateForm.value.classroomId
      );
    }
  }

  public searchStudent(input: string): void {
    this.studentPresenter.searchStudents(input);
  }
}
