package com.example.demo.student.application;

import com.example.demo.student.Student;
import com.example.demo.student.StudentDomain;
import com.example.demo.student.StudentRepository;
import com.example.demo.classroom.ClassroomRepository;
import com.example.demo.exception.APIEntityNotFoundException;
import com.example.demo.exception.BadRequestException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class StudentApplicationService {

    private final StudentRepository studentRepository;
    private final ClassroomRepository classroomRepository;

    @Autowired
    public StudentApplicationService(StudentRepository studentRepository, ClassroomRepository classroomRepository) {
        this.studentRepository = studentRepository;
        this.classroomRepository = classroomRepository;
    }

    public StudentResult execute(StudentCommand command) {
        StudentResult result = new StudentResult();
        try {
            switch (command.getOperation()) {
                case GET_ALL:
                    List<StudentDomain> students = studentRepository.findAll().stream()
                            .map(this::convertToDomain)
                            .collect(Collectors.toList());
                    result.setStudents(students);
                    result.setSuccess(true);
                    break;
                case GET_BY_ID:
                    Student studentById = studentRepository.findById(command.getId()).orElseThrow(() 
                            -> new APIEntityNotFoundException("student with id " + command.getId() + " was not found"));
                    result.setStudent(convertToDomain(studentById));
                    result.setSuccess(true);
                    break;
                case ADD:
                    Student newStudent = convertToEntity(command);
                    Optional<Student> studentByEmail = studentRepository.findStudentByEmail(newStudent.getEmail());
                    if (studentByEmail.isPresent()) {
                        throw new BadRequestException("Email already exist in database");
                    }
                    boolean exists = classroomRepository.existsById(command.getClassroomId());
                    if (!exists) {
                        throw new APIEntityNotFoundException("Classroom with id " + command.getClassroomId() + " was not found");
                    }
                    newStudent.setClassroom(classroomRepository.getById(command.getClassroomId()));
                    studentRepository.save(newStudent);
                    result.setStudent(convertToDomain(newStudent));
                    result.setSuccess(true);
                    break;
                case DELETE:
                    boolean existsDelete = studentRepository.existsById(command.getId());
                    if (!existsDelete) {
                        throw new APIEntityNotFoundException("student with id = " + command.getId() + " does not exist in database");
                    }
                    studentRepository.deleteById(command.getId());
                    result.setSuccess(true);
                    break;
                case UPDATE:
                    Student studentToUpdate = studentRepository.findById(command.getId()).orElseThrow(() 
                            -> new APIEntityNotFoundException("student with id " + command.getId() + " does not exist"));

                    if (command.getName() != null && command.getName().length() > 0 && !command.getName().equals(studentToUpdate.getName())) {
                        studentToUpdate.setName(command.getName());
                    }
                    if (command.getEmail() != null && command.getEmail().length() > 0 && !command.getEmail().equals(studentToUpdate.getEmail())) {
                        Optional<Student> studentByEmailUpdate = studentRepository.findStudentByEmail(command.getEmail());
                        if (studentByEmailUpdate.isPresent()) {
                            throw new BadRequestException("Email already exist in database");
                        }
                        studentToUpdate.setEmail(command.getEmail());
                    }
                    if (command.getGender() != null && !command.getGender().equals(studentToUpdate.getGender())) {
                        studentToUpdate.setGender(command.getGender());
                    }
                    if (command.getDob() != null && !command.getDob().equals(studentToUpdate.getDob())) {
                        studentToUpdate.setDob(command.getDob());
                    }
                    if (command.getClassroomId() != null) {
                        if (studentToUpdate.getClassroom() == null || !command.getClassroomId().equals(studentToUpdate.getClassroom().getId())) {
                            boolean classroomExists = classroomRepository.existsById(command.getClassroomId());
                            if (!classroomExists) {
                                throw new APIEntityNotFoundException("Classroom with id " + command.getClassroomId() + " was not found");
                            }
                            studentToUpdate.setClassroom(classroomRepository.getById(command.getClassroomId()));
                        }
                    }
                    studentRepository.save(studentToUpdate);
                    result.setStudent(convertToDomain(studentToUpdate));
                    result.setSuccess(true);
                    break;
                default:
                    result.setSuccess(false);
                    result.setMessage("Unknown operation");
            }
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

    private Student convertToEntity(StudentCommand command) {
        Student student = new Student();
        student.setId(command.getId());
        student.setName(command.getName());
        student.setEmail(command.getEmail());
        student.setGender(command.getGender());
        student.setDob(command.getDob());
        return student;
    }
}
