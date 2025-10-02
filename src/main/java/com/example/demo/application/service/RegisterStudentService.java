package com.example.demo.application.service;

import com.example.demo.application.usecase.RegisterStudentUseCase;
import com.example.demo.domain.model.Classroom;
import com.example.demo.domain.model.Gender;
import com.example.demo.domain.model.Student;
import com.example.demo.domain.repository.ClassroomRepository;
import com.example.demo.domain.repository.StudentRepository;
import com.example.demo.exception.APIEntityNotFoundException;
import com.example.demo.exception.BadRequestException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
public class RegisterStudentService implements RegisterStudentUseCase {

    private final StudentRepository studentRepository;
    private final ClassroomRepository classroomRepository;

    @Autowired
    public RegisterStudentService(StudentRepository studentRepository, ClassroomRepository classroomRepository) {
        this.studentRepository = studentRepository;
        this.classroomRepository = classroomRepository;
    }

    @Override
    public Student execute(String name, String email, Gender gender, LocalDate dob, Integer classroomId) {
        // Check if student with same email already exists
        if (studentRepository.existsByEmail(email)) {
            throw new BadRequestException("Student with email '" + email + "' already exists");
        }

        // Find classroom
        Classroom classroom = classroomRepository.findById(classroomId)
            .orElseThrow(() -> new APIEntityNotFoundException("Classroom with id " + classroomId + " was not found"));

        // Create student using domain logic
        Student student = new Student(name, email, gender, dob, classroom);
        
        return studentRepository.save(student);
    }
}
