import { FacultyEntity } from './faculty.entity';

export class ClassroomEntity {
    constructor(
        public readonly id: number,
        public readonly name: string,
        public readonly faculty: FacultyEntity
    ) { }

    static create(data: {
        id: number;
        name: string;
        faculty: FacultyEntity;
    }): ClassroomEntity {
        return new ClassroomEntity(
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
