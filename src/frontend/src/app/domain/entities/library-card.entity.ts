import { StudentEntity } from './student.entity';

export class LibraryCardEntity {
    constructor(
        public readonly id: number,
        public readonly cardNumber: string,
        public readonly student: StudentEntity
    ) { }

    static create(data: {
        id: number;
        cardNumber: string;
        student: StudentEntity;
    }): LibraryCardEntity {
        return new LibraryCardEntity(
            data.id,
            data.cardNumber,
            data.student
        );
    }

    isValid(): boolean {
        return !!(this.cardNumber && this.student);
    }

    getDisplayInfo(): string {
        return `Card: ${this.cardNumber} - ${this.student.name}`;
    }
}
