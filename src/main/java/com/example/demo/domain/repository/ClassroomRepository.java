package com.example.demo.domain.repository;

import com.example.demo.domain.model.Classroom;

import java.util.List;
import java.util.Optional;

public interface ClassroomRepository {
    
    List<Classroom> findAll();
    
    Optional<Classroom> findById(Integer id);
    
    Optional<Classroom> findByName(String name);
    
    Classroom save(Classroom classroom);
    
    void deleteById(Integer id);
    
    boolean existsById(Integer id);
    
    boolean existsByName(String name);
}
