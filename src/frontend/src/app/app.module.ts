import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule, routingComponent } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';

import { StudentService } from './service/student.service';
import { ClassroomService } from './service/classroom.service';
import { FacultyService } from './service/faculty.service';
import { CourseService } from './service/course.service';
import { ResultService } from './service/result.service';
import { LibraryCardService } from './service/library-card.service';

// NgRx imports
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { environment } from '../environments/environment';

// Store imports
import { studentReducer } from './store/student/student.reducer';
import { classroomReducer } from './store/classroom/classroom.reducer';
import { facultyReducer } from './store/faculty/faculty.reducer';
import { StudentEffects } from './store/student/student.effects';
import { ClassroomEffects } from './store/classroom/classroom.effects';
import { FacultyEffects } from './store/faculty/faculty.effects';

@NgModule({
  declarations: [
    AppComponent,
    routingComponent,

  ],
  imports: [
    BrowserModule,
    HttpClientModule, //httpClient
    FormsModule, //Form
    AppRoutingModule,
    // NgRx Store configuration
    StoreModule.forRoot({
      student: studentReducer,
      classroom: classroomReducer,
      faculty: facultyReducer
    }),
    EffectsModule.forRoot([
      StudentEffects,
      ClassroomEffects,
      FacultyEffects
    ]),
    StoreDevtoolsModule.instrument({
      maxAge: 25,
      logOnly: environment.production
    })
  ],
  providers: [StudentService, ClassroomService, FacultyService, CourseService, ResultService, LibraryCardService], //Declare Service
  bootstrap: [AppComponent]
})
export class AppModule { }
