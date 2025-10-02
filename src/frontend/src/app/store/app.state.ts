import { StudentState } from './student/student.state';
import { ClassroomState } from './classroom/classroom.state';
import { FacultyState } from './faculty/faculty.state';

export interface AppState {
    student: StudentState;
    classroom: ClassroomState;
    faculty: FacultyState;
}
