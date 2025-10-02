package com.example.demo.domain.repository;

import com.example.demo.domain.model.Course;

import java.util.List;
import java.util.Optional;

public interface CourseRepository {
    
    List<Course> findAll();
    
    Optional<Course> findById(Integer id);
    
    Optional<Course> findByName(String name);
    
    Course save(Course course);
    
    void deleteById(Integer id);
    
    boolean existsById(Integer id);
    
    boolean existsByName(String name);
}
