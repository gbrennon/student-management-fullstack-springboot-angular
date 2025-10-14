package com.example.demo.student;

import com.example.demo.classroom.ClassroomRepository;
import com.example.demo.exception.APIEntityNotFoundException;
import com.example.demo.exception.BadRequestException;
import com.example.demo.student.application.GetAllStudentsService;
import com.example.demo.student.application.GetStudentByIdService;
import com.example.demo.student.application.StudentResult;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Objects;
import java.util.Optional;

@Service //this annotation marks a Java class that performs some business logic
public class StudentService {

    private final GetAllStudentsService getAllStudentsService;
    private final GetStudentByIdService getStudentByIdService;
    private final ClassroomRepository classroomRepository;

    @Autowired //studentRepository autowired inject into StudentService
    public StudentService(GetAllStudentsService getAllStudentsService, GetStudentByIdService getStudentByIdService, ClassroomRepository classroomRepository) {
        this.getAllStudentsService = getAllStudentsService;
        this.getStudentByIdService = getStudentByIdService;
        this.classroomRepository = classroomRepository;
    }

    public List<Student> getStudent()
    {
        StudentResult result = getAllStudentsService.execute();
        if (!result.isSuccess() || result.getStudents() == null) {
            throw new RuntimeException("Error fetching students: " + result.getMessage());
        }
        return result.getStudents().stream()
                .map(student -> new Student(student.getId(), student.getName(), student.getEmail(), student.getGender(), student.getDob()))
                .toList();
    }

    public List<Student> getStudentInWhichFaculty(Integer facultyId)
    {
        // This method might need a specific service, so for now, return an empty list or implement later
        return List.of();
    }

    public Student getStudentById(Integer studentId)
    {
        StudentResult result = getStudentByIdService.execute(studentId);
        if (!result.isSuccess() || result.getStudent() == null) {
            throw new APIEntityNotFoundException("student with id " + studentId + " was not found");
        }
        return new Student(result.getStudent().getId(), result.getStudent().getName(), result.getStudent().getEmail(),
                result.getStudent().getGender(), result.getStudent().getDob());
    }

//    public Student addStudent(Student student, Integer classroomId) {
//        Optional<Student> studentByEmail = studentRepository.findStudentByEmail(student.getEmail());
//        if(studentByEmail.isPresent()) //if email of student is present in database
//        {
//            throw new IllegalStateException("Email already exist in database");
//        }
//        boolean exists = classroomRepository.existsById(classroomId);
//        if(!exists)
//        {
//            throw new APIEntityNotFoundException("Classroom with id "+classroomId+ " was not found");
//        }
//        student.setClassroom(classroomRepository.getById(classroomId));
//        studentRepository.save(student);
//        System.out.println(student);
//        return student;
//    }

    public void addStudent(Student student,Integer classroomId) {
        // This method should use an AddStudentService, but for now, we'll leave it as is or remove it
        // Since we don't have an AddStudentService injected, we'll throw an exception or implement later
        throw new UnsupportedOperationException("addStudent method not implemented with new services");
    }

    public void deleteStudent(Integer studentId)
    {
        // This method should use a DeleteStudentService, but for now, we'll leave it as is or remove it
        throw new UnsupportedOperationException("deleteStudent method not implemented with new services");
    }

    public void updateStudent(Integer studentId, String name, String email, Gender gender, LocalDate dob, Integer classroomId)
    {
        // This method should use an UpdateStudentService, but for now, we'll leave it as is or remove it
        throw new UnsupportedOperationException("updateStudent method not implemented with new services");
    }


}
