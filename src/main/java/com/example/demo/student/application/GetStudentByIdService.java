package com.example.demo.student.application;

import com.example.demo.student.Student;
import com.example.demo.student.StudentDomain;
import com.example.demo.student.StudentRepository;
import com.example.demo.exception.APIEntityNotFoundException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class GetStudentByIdService {

    private final StudentRepository studentRepository;

    @Autowired
    public GetStudentByIdService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public StudentResult execute(Integer id) {
        StudentResult result = new StudentResult();
        try {
            Student student = studentRepository.findById(id).orElseThrow(() 
                    -> new APIEntityNotFoundException("student with id " + id + " was not found"));
            result.setStudent(convertToDomain(student));
            result.setSuccess(true);
        } catch (Exception e) {
            result.setSuccess(false);
            result.setMessage(e.getMessage());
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
