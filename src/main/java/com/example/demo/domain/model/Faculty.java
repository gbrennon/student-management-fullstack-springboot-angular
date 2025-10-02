package com.example.demo.domain.model;

import com.example.demo.exception.BadRequestException;

import javax.persistence.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Entity(name = "Faculty")
@Table(name = "faculty", uniqueConstraints = {
    @UniqueConstraint(
        name = "faculty_name_unique",
        columnNames = "name")
})
public class Faculty {

    @Id
    @SequenceGenerator(name = "faculty_sequence", sequenceName = "faculty_sequence", allocationSize = 1)
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "faculty_sequence")
    @Column(name = "id", updatable = false, nullable = false)
    private int id;

    @Column(name = "name", nullable = false)
    private String name;

    @OneToMany(mappedBy = "faculty", cascade = CascadeType.ALL)
    private List<Classroom> classrooms = new ArrayList<>();

    @OneToMany(mappedBy = "faculty", cascade = CascadeType.ALL)
    private List<Course> courses = new ArrayList<>();

    public Faculty() {
    }

    public Faculty(String name) {
        this.validateName(name);
        this.name = name;
    }

    // Domain business logic methods
    public void changeName(String newName) {
        this.validateName(newName);
        if (!Objects.equals(this.name, newName)) {
            this.name = newName;
        }
    }

    public Classroom addClassroom(String classroomName) {
        this.validateClassroomName(classroomName);
        Classroom classroom = new Classroom(classroomName, this);
        this.classrooms.add(classroom);
        return classroom;
    }

    public Course addCourse(String courseName) {
        this.validateCourseName(courseName);
        Course course = new Course(courseName, this);
        this.courses.add(course);
        return course;
    }

    public boolean canStudentEnrollInCourse(Student student, Course course) {
        if (student.getClassroom() == null || student.getClassroom().getFaculty() == null) {
            return false;
        }
        return Objects.equals(student.getClassroom().getFaculty().getId(), this.id) &&
               Objects.equals(course.getFaculty().getId(), this.id);
    }

    // Validation methods
    private void validateName(String name) {
        if (name == null || name.trim().isEmpty()) {
            throw new BadRequestException("Faculty name cannot be null or empty");
        }
    }

    private void validateClassroomName(String classroomName) {
        if (classroomName == null || classroomName.trim().isEmpty()) {
            throw new BadRequestException("Classroom name cannot be null or empty");
        }
        
        boolean nameExists = this.classrooms.stream()
            .anyMatch(classroom -> Objects.equals(classroom.getName(), classroomName));
        
        if (nameExists) {
            throw new BadRequestException("Classroom with name '" + classroomName + "' already exists in this faculty");
        }
    }

    private void validateCourseName(String courseName) {
        if (courseName == null || courseName.trim().isEmpty()) {
            throw new BadRequestException("Course name cannot be null or empty");
        }
        
        boolean nameExists = this.courses.stream()
            .anyMatch(course -> Objects.equals(course.getName(), courseName));
        
        if (nameExists) {
            throw new BadRequestException("Course with name '" + courseName + "' already exists in this faculty");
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

    public List<Classroom> getClassrooms() {
        return classrooms;
    }

    public void setClassrooms(List<Classroom> classrooms) {
        this.classrooms = classrooms;
    }

    public List<Course> getCourses() {
        return courses;
    }

    public void setCourses(List<Course> courses) {
        this.courses = courses;
    }

    @Override
    public String toString() {
        return "Faculty{" +
                "id=" + id +
                ", name='" + name + '\'' +
                '}';
    }
}
