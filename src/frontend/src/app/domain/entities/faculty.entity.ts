export class FacultyEntity {
    constructor(
        public readonly id: number,
        public readonly name: string
    ) { }

    static create(data: {
        id: number;
        name: string;
    }): FacultyEntity {
        return new FacultyEntity(
            data.id,
            data.name
        );
    }

    isValid(): boolean {
        return !!(this.name);
    }
}
