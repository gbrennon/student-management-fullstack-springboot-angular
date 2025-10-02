import { Provider } from '@angular/core';
import { StudentRepository } from './domain/repositories/student.repository';
import { ClassroomRepository } from './domain/repositories/classroom.repository';
import { StudentRepositoryImpl } from './infrastructure/repositories/student.repository.impl';
import { ClassroomRepositoryImpl } from './infrastructure/repositories/classroom.repository.impl';

export const APP_PROVIDERS: Provider[] = [
    {
        provide: StudentRepository,
        useClass: StudentRepositoryImpl
    },
    {
        provide: ClassroomRepository,
        useClass: ClassroomRepositoryImpl
    }
];
