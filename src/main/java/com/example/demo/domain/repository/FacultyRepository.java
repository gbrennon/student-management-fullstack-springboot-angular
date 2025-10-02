package com.example.demo.domain.repository;

import com.example.demo.domain.model.Faculty;

import java.util.List;
import java.util.Optional;

public interface FacultyRepository {
    
    List<Faculty> findAll();
    
    Optional<Faculty> findById(Integer id);
    
    Optional<Faculty> findByName(String name);
    
    Faculty save(Faculty faculty);
    
    void deleteById(Integer id);
    
    boolean existsById(Integer id);
    
    boolean existsByName(String name);
}
