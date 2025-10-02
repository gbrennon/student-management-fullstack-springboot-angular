package com.example.demo.domain.model;

import com.example.demo.exception.BadRequestException;

import javax.persistence.*;
import java.util.Objects;

@Entity(name = "Result")
@Table(name = "result")
public class Result {

    @EmbeddedId
    private ResultId id;

    @ManyToOne
    @MapsId("studentId")
    @JoinColumn(name = "student_id")
    private Student student;

    @ManyToOne
    @MapsId("courseId")
    @JoinColumn(name = "course_id")
    private Course course;

    @Column(name = "grade", nullable = false)
    private Integer grade;

    public Result() {
    }

    public Result(Student student, Course course, Integer grade) {
        this.validateStudent(student);
        this.validateCourse(course);
        this.validateGrade(grade);
        this.validateEnrollmentEligibility(student, course);
        
        this.id = new ResultId(student.getId(), course.getId());
        this.student = student;
        this.course = course;
        this.grade = grade;
    }

    // Domain business logic methods
    public void updateGrade(Integer newGrade) {
        this.validateGrade(newGrade);
        if (!Objects.equals(this.grade, newGrade)) {
            this.grade = newGrade;
        }
    }

    public boolean isPassing() {
        return this.grade != null && this.grade >= 60; // Assuming 60 is passing grade
    }

    public String getGradeLevel() {
        if (this.grade == null) {
            return "No Grade";
        }
        if (this.grade >= 90) {
            return "A";
        } else if (this.grade >= 80) {
            return "B";
        } else if (this.grade >= 70) {
            return "C";
        } else if (this.grade >= 60) {
            return "D";
        } else {
            return "F";
        }
    }

    public boolean isFromSameFaculty() {
        if (this.student.getClassroom() == null || 
            this.student.getClassroom().getFaculty() == null ||
            this.course.getFaculty() == null) {
            return false;
        }
        return Objects.equals(
            this.student.getClassroom().getFaculty().getId(),
            this.course.getFaculty().getId()
        );
    }

    // Validation methods
    private void validateStudent(Student student) {
        if (student == null) {
            throw new BadRequestException("Student cannot be null");
        }
    }

    private void validateCourse(Course course) {
        if (course == null) {
            throw new BadRequestException("Course cannot be null");
        }
    }

    private void validateGrade(Integer grade) {
        if (grade == null) {
            throw new BadRequestException("Grade cannot be null");
        }
        if (grade < 0 || grade > 100) {
            throw new BadRequestException("Grade must be between 0 and 100");
        }
    }

    private void validateEnrollmentEligibility(Student student, Course course) {
        if (!student.canEnrollInCourse(course)) {
            String studentFaculty = student.getClassroom() != null && 
                                  student.getClassroom().getFaculty() != null ?
                                  student.getClassroom().getFaculty().getName() : "Unknown";
            String courseFaculty = course.getFaculty() != null ?
                                 course.getFaculty().getName() : "Unknown";
            
            throw new BadRequestException(
                String.format("Student from faculty '%s' cannot enroll in course from faculty '%s'",
                    studentFaculty, courseFaculty)
            );
        }
    }

    // Getters and setters
    public ResultId getId() {
        return id;
    }

    public void setId(ResultId id) {
        this.id = id;
    }

    public Student getStudent() {
        return student;
    }

    public void setStudent(Student student) {
        this.student = student;
    }

    public Course getCourse() {
        return course;
    }

    public void setCourse(Course course) {
        this.course = course;
    }

    public Integer getGrade() {
        return grade;
    }

    public void setGrade(Integer grade) {
        this.grade = grade;
    }

    @Override
    public String toString() {
        return "Result{" +
                "id=" + id +
                ", student=" + (student != null ? student.getName() : "null") +
                ", course=" + (course != null ? course.getName() : "null") +
                ", grade=" + grade +
                '}';
    }
}
