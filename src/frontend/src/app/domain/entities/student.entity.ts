import { Gender } from '../../enum/gender.enum';
import { ClassroomEntity } from './classroom.entity';

export class StudentEntity {
    constructor(
        public readonly id: number,
        public readonly name: string,
        public readonly email: string,
        public readonly gender: Gender,
        public readonly address: string,
        public readonly dob: Date,
        public readonly classroom: ClassroomEntity
    ) { }

    static create(data: {
        id: number;
        name: string;
        email: string;
        gender: Gender;
        address: string;
        dob: Date;
        classroom: ClassroomEntity;
    }): StudentEntity {
        return new StudentEntity(
            data.id,
            data.name,
            data.email,
            data.gender,
            data.address,
            data.dob,
            data.classroom
        );
    }

    isValid(): boolean {
        return !!(
            this.name &&
            this.email &&
            this.email.includes('@') &&
            this.gender &&
            this.address &&
            this.dob &&
            this.classroom
        );
    }

    getFullInfo(): string {
        return `${this.name} (${this.email}) - ${this.classroom.name}`;
    }
}
