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

// Clean Architecture imports
import { APP_PROVIDERS } from './app.providers';
import { StudentPresenter } from './presentation/presenters/student.presenter';
import { StudentUseCasesService } from './application/use-cases/student-use-cases.service';
import { StudentHttpClient } from './infrastructure/http/student-http.client';
import { ClassroomHttpClient } from './infrastructure/http/classroom-http.client';

@NgModule({
  declarations: [
    AppComponent,
    routingComponent,

  ],
  imports: [
    BrowserModule,
    HttpClientModule, //httpClient
    FormsModule, //Form
    AppRoutingModule
  ],
  providers: [
    // Legacy services (keeping for other components that haven't been refactored yet)
    StudentService,
    ClassroomService,
    FacultyService,
    CourseService,
    ResultService,
    LibraryCardService,

    // Clean Architecture providers
    ...APP_PROVIDERS,
    StudentPresenter,
    StudentUseCasesService,
    StudentHttpClient,
    ClassroomHttpClient
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
