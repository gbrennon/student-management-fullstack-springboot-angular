package com.example.demo.student.infrastructure;

import com.example.demo.student.Student;

import java.util.List;
import java.util.Optional;

public interface StudentRepositoryPort {
    List<Student> findAll();
    Optional<Student> findById(Integer id);
    <S extends Student> S save(S entity);
    void deleteById(Integer id);
    Optional<Student> findStudentByEmail(String email);
    List<Student> findStudentInWhichFaculty(int facultyId);
}
