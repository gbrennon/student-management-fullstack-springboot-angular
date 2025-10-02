import { CourseEntity } from './course.entity';
import { StudentEntity } from './student.entity';

export class ResultEntity {
    constructor(
        public readonly id: number,
        public readonly student: StudentEntity,
        public readonly course: CourseEntity,
        public readonly grade: number
    ) { }

    static create(data: {
        id: number;
        student: StudentEntity;
        course: CourseEntity;
        grade: number;
    }): ResultEntity {
        return new ResultEntity(
            data.id,
            data.student,
            data.course,
            data.grade
        );
    }

    isValid(): boolean {
        return !!(
            this.student &&
            this.course &&
            this.grade >= 0 &&
            this.grade <= 100
        );
    }

    isPassing(): boolean {
        return this.grade >= 60;
    }

    getGradeStatus(): string {
        return this.isPassing() ? 'PASS' : 'FAIL';
    }
}
