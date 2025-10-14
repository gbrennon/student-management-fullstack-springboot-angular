package com.example.demo.student.domain;

import com.example.demo.student.Gender;

import java.time.LocalDate;

public class StudentDomain {
    private final int id;
    private final String name;
    private final String email;
    private final Gender gender;
    private final LocalDate dob;

    public StudentDomain(int id, String name, String email, Gender gender, LocalDate dob) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.gender = gender;
        this.dob = dob;
        System.out.println("StudentDomain: Instance created with id=" + id + ", name=" + name);
    }

    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public Gender getGender() {
        return gender;
    }

    public LocalDate getDob() {
        return dob;
    }
}
