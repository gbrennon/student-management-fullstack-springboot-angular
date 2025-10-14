package com.example.demo.student.application;

import com.example.demo.student.Student;
import com.example.demo.student.StudentDomain;
import com.example.demo.student.StudentRepository;
import com.example.demo.classroom.ClassroomRepository;
import com.example.demo.exception.APIEntityNotFoundException;
import com.example.demo.exception.BadRequestException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AddStudentService {

    private final StudentRepository studentRepository;
    private final ClassroomRepository classroomRepository;

    @Autowired
    public AddStudentService(StudentRepository studentRepository, ClassroomRepository classroomRepository) {
        this.studentRepository = studentRepository;
        this.classroomRepository = classroomRepository;
    }

    public StudentResult execute(StudentDomain studentDomain, Integer classroomId) {
        StudentResult result = new StudentResult();
        try {
            Student student = convertToEntity(studentDomain);
            if (studentRepository.findStudentByEmail(student.getEmail()).isPresent()) {
                throw new BadRequestException("Email already exist in database");
            }
            boolean exists = classroomRepository.existsById(classroomId);
            if (!exists) {
                throw new APIEntityNotFoundException("Classroom with id " + classroomId + " was not found");
            }
            student.setClassroom(classroomRepository.getById(classroomId));
            studentRepository.save(student);
            result.setStudent(convertToDomain(student));
            result.setSuccess(true);
        } catch (Exception e) {
            result.setSuccess(false);
            result.setMessage(e.getMessage());
        }
        return result;
    }

    private Student convertToEntity(StudentDomain studentDomain) {
        Student student = new Student();
        student.setId(studentDomain.getId());
        student.setName(studentDomain.getName());
        student.setEmail(studentDomain.getEmail());
        student.setGender(studentDomain.getGender());
        student.setDob(studentDomain.getDob());
        return student;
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
