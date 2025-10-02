package com.example.demo.domain.model;

import com.example.demo.exception.BadRequestException;

import javax.persistence.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Entity(name = "Course")
@Table(name = "course", uniqueConstraints = {
    @UniqueConstraint(name = "course_name_unique",
        columnNames = "name")
})
public class Course {

    @Id
    @SequenceGenerator(name = "course_sequence",
        sequenceName = "course_sequence",
        allocationSize = 1)
    @GeneratedValue(strategy = GenerationType.SEQUENCE,
        generator = "course_sequence")
    @Column(name = "id",
        updatable = false,
        nullable = false)
    private int id;

    @Column(name = "name", nullable = false)
    private String name;

    @ManyToOne
    @JoinColumn(name = "faculty_id",
        referencedColumnName = "id",
        foreignKey = @ForeignKey(name = "fk_course_faculty"))
    private Faculty faculty;

    @OneToMany(mappedBy = "course", cascade = CascadeType.ALL)
    private List<Result> results = new ArrayList<>();

    public Course() {
    }

    public Course(String name, Faculty faculty) {
        this.validateName(name);
        this.validateFaculty(faculty);
        this.name = name;
        this.faculty = faculty;
    }

    // Domain business logic methods
    public void changeName(String newName) {
        this.validateName(newName);
        if (!Objects.equals(this.name, newName)) {
            this.name = newName;
        }
    }

    public void changeFaculty(Faculty newFaculty) {
        this.validateFaculty(newFaculty);
        if (!Objects.equals(this.faculty.getId(), newFaculty.getId())) {
            this.faculty = newFaculty;
        }
    }

    public boolean canStudentEnroll(Student student) {
        if (student.getClassroom() == null || student.getClassroom().getFaculty() == null) {
            return false;
        }
        return Objects.equals(student.getClassroom().getFaculty().getId(), this.faculty.getId());
    }

    public List<Student> getEnrolledStudents() {
        return this.results.stream()
            .map(Result::getStudent)
            .toList();
    }

    public int getEnrollmentCount() {
        return this.results.size();
    }

    public boolean hasStudentEnrolled(Student student) {
        return this.results.stream()
            .anyMatch(result -> Objects.equals(result.getStudent().getId(), student.getId()));
    }

    // Validation methods
    private void validateName(String name) {
        if (name == null || name.trim().isEmpty()) {
            throw new BadRequestException("Course name cannot be null or empty");
        }
    }

    private void validateFaculty(Faculty faculty) {
        if (faculty == null) {
            throw new BadRequestException("Faculty cannot be null");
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

    public Faculty getFaculty() {
        return faculty;
    }

    public void setFaculty(Faculty faculty) {
        this.faculty = faculty;
    }

    public List<Result> getResults() {
        return results;
    }

    public void setResults(List<Result> results) {
        this.results = results;
    }

    @Override
    public String toString() {
        return "Course{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", faculty=" + faculty +
                '}';
    }
}
