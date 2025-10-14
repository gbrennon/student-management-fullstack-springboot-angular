package com.example.demo.student.application;

import com.example.demo.student.StudentDomain;

import java.util.List;

public class StudentResult {
    private List<StudentDomain> students;
    private StudentDomain student;
    private boolean success;
    private String message;

    // Default constructor
    public StudentResult() {
    }

    public StudentResult(List<StudentDomain> students, StudentDomain student, boolean success, String message) {
        this.students = students;
        this.student = student;
        this.success = success;
        this.message = message;
    }

    // Getters and setters
    public List<StudentDomain> getStudents() {
        return students;
    }

    public void setStudents(List<StudentDomain> students) {
        this.students = students;
    }

    public StudentDomain getStudent() {
        return student;
    }

    public void setStudent(StudentDomain student) {
        this.student = student;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
