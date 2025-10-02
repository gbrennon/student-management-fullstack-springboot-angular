package com.example.demo.application.usecase;

import com.example.demo.domain.model.Gender;
import com.example.demo.domain.model.Student;

import java.time.LocalDate;

public interface RegisterStudentUseCase {
    Student execute(String name, String email, Gender gender, LocalDate dob, Integer classroomId);
}
