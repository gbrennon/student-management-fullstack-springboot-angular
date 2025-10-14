package com.example.demo.student.presentation;

import com.example.demo.student.application.GetAllStudentsService;
import com.example.demo.student.application.GetStudentByIdService;
import com.example.demo.student.application.StudentResult;
import com.example.demo.student.domain.StudentDomain;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/students")
public class StudentController {

    private final GetAllStudentsService getAllStudentsService;
    private final GetStudentByIdService getStudentByIdService;

    @Autowired
    public StudentController(GetAllStudentsService getAllStudentsService, GetStudentByIdService getStudentByIdService) {
        this.getAllStudentsService = getAllStudentsService;
        this.getStudentByIdService = getStudentByIdService;
    }

    @GetMapping
    public List<StudentDomain> getAllStudents() {
        StudentResult result = getAllStudentsService.execute();
        if (!result.isSuccess() || result.getStudents() == null) {
            throw new RuntimeException("Error fetching students: " + result.getMessage());
        }
        return result.getStudents();
    }

    @GetMapping("/{id}")
    public StudentDomain getStudentById(@PathVariable Integer id) {
        StudentResult result = getStudentByIdService.execute(id);
        if (!result.isSuccess() || result.getStudent() == null) {
            throw new RuntimeException("Error fetching student: " + result.getMessage());
        }
        return result.getStudent();
    }
}
