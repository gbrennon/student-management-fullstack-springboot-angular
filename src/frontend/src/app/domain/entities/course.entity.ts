import { FacultyEntity } from './faculty.entity';

export class CourseEntity {
    constructor(
        public readonly id: number,
        public readonly name: string,
        public readonly faculty: FacultyEntity
    ) { }

    static create(data: {
        id: number;
        name: string;
        faculty: FacultyEntity;
    }): CourseEntity {
        return new CourseEntity(
            data.id,
            data.name,
            data.faculty
        );
    }

    isValid(): boolean {
        return !!(this.name && this.faculty);
    }

    getFullName(): string {
        return `${this.name} - ${this.faculty.name}`;
    }
}
