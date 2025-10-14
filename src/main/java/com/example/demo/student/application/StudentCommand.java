package com.example.demo.student.application;

import com.example.demo.student.Gender;

import java.time.LocalDate;

public class StudentCommand {
    private Integer id;
    private String name;
    private String email;
    private Gender gender;
    private LocalDate dob;
    private Integer classroomId;
    private Operation operation;

    public enum Operation {
        GET_BY_ID,
        GET_ALL,
        ADD,
        DELETE,
        UPDATE
    }

    // Default constructor
    public StudentCommand() {
    }

    public StudentCommand(Integer id, String name, String email, Gender gender, LocalDate dob, Integer classroomId, Operation operation) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.gender = gender;
        this.dob = dob;
        this.classroomId = classroomId;
        this.operation = operation;
    }

    // Getters and setters
    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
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

    public Integer getClassroomId() {
        return classroomId;
    }

    public void setClassroomId(Integer classroomId) {
        this.classroomId = classroomId;
    }

    public Operation getOperation() {
        return operation;
    }

    public void setOperation(Operation operation) {
        this.operation = operation;
    }
}
