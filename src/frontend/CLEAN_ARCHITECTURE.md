# Clean Architecture Implementation

This document describes the Clean Architecture implementation for the Angular frontend of the Student Management System.

## Architecture Overview

The application has been refactored to follow Clean Architecture principles, organizing code into distinct layers with clear separation of concerns:

```
src/app/
├── domain/                 # Domain Layer (Business Logic)
│   ├── entities/          # Business entities
│   ├── repositories/      # Repository interfaces
│   └── use-cases/         # Business use cases
├── application/           # Application Layer (Use Case Orchestration)
│   └── use-cases/         # Use case implementations
├── infrastructure/        # Infrastructure Layer (External Concerns)
│   ├── http/             # HTTP clients
│   └── repositories/     # Repository implementations
├── presentation/          # Presentation Layer (UI)
│   ├── components/       # UI components
│   └── presenters/       # Presentation logic
├── interface/            # Legacy interfaces (to be removed)
├── service/              # Legacy services (to be removed)
└── component/            # Legacy components (to be removed)
```

## Layer Descriptions

### 1. Domain Layer (`domain/`)
The innermost layer containing business logic and rules.

- **Entities** (`entities/`): Core business objects with business logic
  - `StudentEntity`: Student business entity with validation
  - `ClassroomEntity`: Classroom business entity
  - `FacultyEntity`: Faculty business entity
  - `CourseEntity`: Course business entity
  - `ResultEntity`: Result business entity with grade validation
  - `LibraryCardEntity`: Library card business entity

- **Repository Interfaces** (`repositories/`): Contracts for data access
  - `StudentRepository`: Abstract class defining student data operations
  - `ClassroomRepository`: Abstract class defining classroom data operations
  - And similar interfaces for other entities

- **Use Cases** (`use-cases/`): Business use case definitions
  - `GetAllStudentsUseCase`: Retrieve all students
  - `AddStudentUseCase`: Add new student with validation
  - `UpdateStudentUseCase`: Update student information
  - `DeleteStudentUseCase`: Delete student
  - `SearchStudentsUseCase`: Search students by criteria

### 2. Application Layer (`application/`)
Orchestrates use cases and coordinates between layers.

- **Use Case Services** (`use-cases/`): Service classes that coordinate use cases
  - `StudentUseCasesService`: Coordinates all student-related use cases

### 3. Infrastructure Layer (`infrastructure/`)
Handles external concerns like HTTP communication and data persistence.

- **HTTP Clients** (`http/`): Handle HTTP communication with backend
  - `StudentHttpClient`: HTTP operations for student data
  - `ClassroomHttpClient`: HTTP operations for classroom data

- **Repository Implementations** (`repositories/`): Concrete implementations of repository interfaces
  - `StudentRepositoryImpl`: Implementation of StudentRepository using HTTP client
  - `ClassroomRepositoryImpl`: Implementation of ClassroomRepository using HTTP client

### 4. Presentation Layer (`presentation/`)
Handles UI concerns and user interactions.

- **Components** (`components/`): Angular components for UI
  - `StudentComponent`: Refactored student management component

- **Presenters** (`presenters/`): Handle presentation logic and state management
  - `StudentPresenter`: Manages student component state and coordinates with use cases

## Key Benefits

1. **Separation of Concerns**: Each layer has a single responsibility
2. **Dependency Inversion**: Dependencies point inward toward the domain
3. **Testability**: Business logic is isolated and easily testable
4. **Maintainability**: Changes in one layer don't affect others
5. **Flexibility**: Easy to swap implementations (e.g., HTTP client for local storage)

## Dependency Injection

The application uses Angular's dependency injection to wire up the layers:

```typescript
// app.providers.ts
export const APP_PROVIDERS: Provider[] = [
    {
        provide: StudentRepository,
        useClass: StudentRepositoryImpl
    },
    // ... other providers
];
```

## Data Flow

1. **User Interaction**: User interacts with Angular component
2. **Presenter**: Component delegates to presenter for business operations
3. **Use Cases**: Presenter calls appropriate use case through service
4. **Repository**: Use case calls repository interface
5. **Infrastructure**: Repository implementation handles HTTP communication
6. **Response**: Data flows back through the layers to update the UI

## Migration Status

### Completed
- ✅ Student management (fully refactored to Clean Architecture)
- ✅ Domain entities for all business objects
- ✅ Repository interfaces defined
- ✅ Use cases implemented
- ✅ Infrastructure layer with HTTP clients
- ✅ Presentation layer with presenter pattern

### Pending
- ⏳ Classroom management refactoring
- ⏳ Faculty management refactoring
- ⏳ Course management refactoring
- ⏳ Result management refactoring
- ⏳ Library card management refactoring
- ⏳ Remove legacy code (old services and components)

## Usage Example

```typescript
// In a component
constructor(private studentPresenter: StudentPresenter) {}

ngOnInit() {
    // Load students through presenter
    this.studentPresenter.loadStudents();
    
    // Subscribe to state changes
    this.studentPresenter.students$.subscribe(students => {
        this.students = students;
    });
}

addStudent(studentData: any) {
    // Add student through presenter
    this.studentPresenter.addStudent(studentData, classroomId);
}
```

## Testing Strategy

The Clean Architecture makes testing easier:

- **Unit Tests**: Test entities and use cases in isolation
- **Integration Tests**: Test repository implementations
- **Component Tests**: Test presenters and components separately
- **E2E Tests**: Test complete user workflows

## Future Improvements

1. **Error Handling**: Implement comprehensive error handling strategy
2. **Caching**: Add caching layer in infrastructure
3. **Offline Support**: Implement offline capabilities
4. **State Management**: Consider adding NgRx for complex state management
5. **Validation**: Enhance domain entity validation
6. **Logging**: Add structured logging throughout the application
