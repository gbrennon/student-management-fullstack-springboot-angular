package com.example.demo.domain.repository;

import com.example.demo.domain.model.Student;

import java.util.List;
import java.util.Optional;

public interface StudentRepository {
    
    List<Student> findAll();
    
    Optional<Student> findById(Integer id);
    
    Optional<Student> findByEmail(String email);
    
    List<Student> findByFacultyId(Integer facultyId);
    
    Student save(Student student);
    
    void deleteById(Integer id);
    
    boolean existsById(Integer id);
    
    boolean existsByEmail(String email);
}
