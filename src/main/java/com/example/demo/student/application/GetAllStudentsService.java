package com.example.demo.student.application;

import com.example.demo.student.Student;
import com.example.demo.student.StudentDomain;
import com.example.demo.student.StudentRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class GetAllStudentsService {

    private final StudentRepository studentRepository;

    @Autowired
    public GetAllStudentsService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public StudentResult execute() {
        StudentResult result = new StudentResult();
        try {
            System.out.println("GetAllStudentsService: Executing get all students");
            List<StudentDomain> students = studentRepository.findAll().stream()
                    .map(this::convertToDomain)
                    .collect(Collectors.toList());
            result.setStudents(students);
            result.setSuccess(true);
            System.out.println("GetAllStudentsService: Retrieved " + students.size() + " students");
        } catch (Exception e) {
            result.setSuccess(false);
            result.setMessage(e.getMessage());
            System.out.println("GetAllStudentsService: Error - " + e.getMessage());
        }
        return result;
    }

    private StudentDomain convertToDomain(Student student) {
        return new StudentDomain(
                student.getId(),
                student.getName(),
                student.getEmail(),
                student.getGender(),
                student.getDob()
        );
    }
}
