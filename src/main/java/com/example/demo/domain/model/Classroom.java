package com.example.demo.domain.model;

import com.example.demo.exception.BadRequestException;

import javax.persistence.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Entity(name = "Classroom")
@Table(name = "classroom", uniqueConstraints = {
    @UniqueConstraint(name = "classroom_name_unique",
        columnNames = "name")
})
public class Classroom {

    @Id
    @SequenceGenerator(name = "classroom_sequence",
        sequenceName = "classroom_sequence",
        allocationSize = 1)
    @GeneratedValue(strategy = GenerationType.SEQUENCE,
        generator = "classroom_sequence")
    @Column(name = "id",
        updatable = false,
        nullable = false)
    private int id;

    @Column(name = "name", nullable = false)
    private String name;

    @OneToMany(mappedBy = "classroom", cascade = CascadeType.ALL)
    private List<Student> students = new ArrayList<>();

    @ManyToOne
    @JoinColumn(name = "faculty_id",
        referencedColumnName = "id",
        foreignKey = @ForeignKey(name = "fk_classroom_faculty"))
    private Faculty faculty;

    public Classroom() {
    }

    public Classroom(String name, Faculty faculty) {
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

    public Student addStudent(String studentName, String email, Gender gender, java.time.LocalDate dob) {
        this.validateStudentEmail(email);
        Student student = new Student(studentName, email, gender, dob, this);
        this.students.add(student);
        return student;
    }

    public void removeStudent(Student student) {
        this.students.remove(student);
    }

    public boolean hasStudentWithEmail(String email) {
        return this.students.stream()
            .anyMatch(student -> Objects.equals(student.getEmail(), email));
    }

    public int getStudentCount() {
        return this.students.size();
    }

    // Validation methods
    private void validateName(String name) {
        if (name == null || name.trim().isEmpty()) {
            throw new BadRequestException("Classroom name cannot be null or empty");
        }
    }

    private void validateFaculty(Faculty faculty) {
        if (faculty == null) {
            throw new BadRequestException("Faculty cannot be null");
        }
    }

    private void validateStudentEmail(String email) {
        if (email == null || email.trim().isEmpty()) {
            throw new BadRequestException("Student email cannot be null or empty");
        }
        
        if (this.hasStudentWithEmail(email)) {
            throw new BadRequestException("Student with email '" + email + "' already exists in this classroom");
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

    public List<Student> getStudents() {
        return students;
    }

    public void setStudents(List<Student> students) {
        this.students = students;
    }

    public Faculty getFaculty() {
        return faculty;
    }

    public void setFaculty(Faculty faculty) {
        this.faculty = faculty;
    }

    @Override
    public String toString() {
        return "Classroom{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", faculty=" + faculty +
                '}';
    }
}
