import { Classroom } from '../../interface/classroom';

export interface ClassroomState {
    classrooms: Classroom[];
    filteredClassrooms: Classroom[];
    selectedClassroom: Classroom | null;
    loading: boolean;
    error: string | null;
    searchTerm: string;
}

export const initialClassroomState: ClassroomState = {
    classrooms: [],
    filteredClassrooms: [],
    selectedClassroom: null,
    loading: false,
    error: null,
    searchTerm: ''
};
