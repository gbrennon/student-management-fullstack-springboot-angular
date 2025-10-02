import { Observable } from 'rxjs';
import { LibraryCardEntity } from '../entities/library-card.entity';

export abstract class LibraryCardRepository {
    abstract getAll(): Observable<LibraryCardEntity[]>;
    abstract add(libraryCard: LibraryCardEntity, studentId: number): Observable<LibraryCardEntity>;
    abstract delete(libraryCardId: number): Observable<void>;
    abstract update(libraryCardId: number, cardNumber: string, studentId: number): Observable<LibraryCardEntity>;
}
