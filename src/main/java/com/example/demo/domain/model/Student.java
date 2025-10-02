package com.example.demo.domain.model;

import com.example.demo.exception.BadRequestException;

import javax.persistence.*;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Entity(name = "Student")
@Table(name = "student", uniqueConstraints = {
    @UniqueConstraint(
        name = "student_email_unique",
        columnNames = "email")
})
public class Student {

    @Id
    @SequenceGenerator(name = "student_sequence",
        sequenceName = "student_sequence",
        allocationSize = 1)
    @GeneratedValue(strategy = GenerationType.SEQUENCE,
        generator = "student_sequence")
    @Column(name = "id",
        updatable = false,
        nullable = false)
    private int id;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "email", nullable = false)
    private String email;

    @Enumerated(value = EnumType.STRING)
    @Column(name = "gender", nullable = false)
    private Gender gender;

    @Column(name = "dob", nullable = false)
    private LocalDate dob;

    @OneToOne(mappedBy = "student", cascade = CascadeType.ALL)
    private LibraryCard libraryCard;

    @ManyToOne
    @JoinColumn(name = "classroom_id",
        referencedColumnName = "id",
        foreignKey = @ForeignKey(name = "fk_classroom"))
    private Classroom classroom;

    @OneToMany(mappedBy = "student", cascade = CascadeType.ALL)
    private List<Result> results = new ArrayList<>();

    public Student() {
    }

    public Student(String name, String email, Gender gender, LocalDate dob, Classroom classroom) {
        this.validateName(name);
        this.validateEmail(email);
        this.validateGender(gender);
        this.validateDateOfBirth(dob);
        this.validateClassroom(classroom);
        
        this.name = name;
        this.email = email;
        this.gender = gender;
        this.dob = dob;
        this.classroom = classroom;
    }

    // Domain business logic methods
    public void changeName(String newName) {
        this.validateName(newName);
        if (!Objects.equals(this.name, newName)) {
            this.name = newName;
        }
    }

    public void changeEmail(String newEmail) {
        this.validateEmail(newEmail);
        if (!Objects.equals(this.email, newEmail)) {
            this.email = newEmail;
        }
    }

    public void changeGender(Gender newGender) {
        this.validateGender(newGender);
        if (!Objects.equals(this.gender, newGender)) {
            this.gender = newGender;
        }
    }

    public void changeDateOfBirth(LocalDate newDob) {
        this.validateDateOfBirth(newDob);
        if (!Objects.equals(this.dob, newDob)) {
            this.dob = newDob;
        }
    }

    public void changeClassroom(Classroom newClassroom) {
        this.validateClassroom(newClassroom);
        if (!Objects.equals(this.classroom.getId(), newClassroom.getId())) {
            this.classroom = newClassroom;
        }
    }

    public LibraryCard issueLibraryCard(String cardNumber) {
        if (this.libraryCard != null) {
            throw new BadRequestException("Student already has a library card");
        }
        this.libraryCard = new LibraryCard(cardNumber, this);
        return this.libraryCard;
    }

    public void revokeLibraryCard() {
        this.libraryCard = null;
    }

    public Result enrollInCourse(Course course, Integer grade) {
        this.validateCourseEnrollment(course);
        
        // Check if already enrolled
        boolean alreadyEnrolled = this.results.stream()
            .anyMatch(result -> Objects.equals(result.getCourse().getId(), course.getId()));
        
        if (alreadyEnrolled) {
            throw new BadRequestException("Student is already enrolled in this course");
        }

        Result result = new Result(this, course, grade);
        this.results.add(result);
        return result;
    }

    public void updateGradeForCourse(Course course, Integer newGrade) {
        Result result = this.results.stream()
            .filter(r -> Objects.equals(r.getCourse().getId(), course.getId()))
            .findFirst()
            .orElseThrow(() -> new BadRequestException("Student is not enrolled in this course"));
        
        result.updateGrade(newGrade);
    }

    public boolean isEnrolledInCourse(Course course) {
        return this.results.stream()
            .anyMatch(result -> Objects.equals(result.getCourse().getId(), course.getId()));
    }

    public boolean canEnrollInCourse(Course course) {
        if (this.classroom == null || this.classroom.getFaculty() == null) {
            return false;
        }
        return Objects.equals(this.classroom.getFaculty().getId(), course.getFaculty().getId());
    }

    public int getAge() {
        return LocalDate.now().getYear() - this.dob.getYear();
    }

    // Validation methods
    private void validateName(String name) {
        if (name == null || name.trim().isEmpty()) {
            throw new BadRequestException("Student name cannot be null or empty");
        }
    }

    private void validateEmail(String email) {
        if (email == null || email.trim().isEmpty()) {
            throw new BadRequestException("Student email cannot be null or empty");
        }
        // Basic email validation
        if (!email.contains("@") || !email.contains(".")) {
            throw new BadRequestException("Invalid email format");
        }
    }

    private void validateGender(Gender gender) {
        if (gender == null) {
            throw new BadRequestException("Student gender cannot be null");
        }
    }

    private void validateDateOfBirth(LocalDate dob) {
        if (dob == null) {
            throw new BadRequestException("Date of birth cannot be null");
        }
        if (dob.isAfter(LocalDate.now())) {
            throw new BadRequestException("Date of birth cannot be in the future");
        }
    }

    private void validateClassroom(Classroom classroom) {
        if (classroom == null) {
            throw new BadRequestException("Classroom cannot be null");
        }
    }

    private void validateCourseEnrollment(Course course) {
        if (course == null) {
            throw new BadRequestException("Course cannot be null");
        }
        if (!this.canEnrollInCourse(course)) {
            throw new BadRequestException("Student cannot enroll in course from different faculty");
        }
    }

    // Getters and setters
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Gender getGender() {
        return gender;
    }

    public void setGender(Gender gender) {
        this.gender = gender;
    }

    public LocalDate getDob() {
        return dob;
    }

    public void setDob(LocalDate dob) {
        this.dob = dob;
    }

    public LibraryCard getLibraryCard() {
        return libraryCard;
    }

    public void setLibraryCard(LibraryCard libraryCard) {
        this.libraryCard = libraryCard;
    }

    public Classroom getClassroom() {
        return classroom;
    }

    public void setClassroom(Classroom classroom) {
        this.classroom = classroom;
    }

    public List<Result> getResults() {
        return results;
    }

    public void setResults(List<Result> results) {
        this.results = results;
    }

    @Override
    public String toString() {
        return "Student{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", email='" + email + '\'' +
                ", gender=" + gender +
                ", dob=" + dob +
                ", classroom=" + classroom +
                '}';
    }
}
