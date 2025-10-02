package com.example.demo.domain.repository;

import com.example.demo.domain.model.Result;
import com.example.demo.domain.model.ResultId;

import java.util.List;
import java.util.Optional;

public interface ResultRepository {
    
    List<Result> findAll();
    
    Optional<Result> findById(ResultId id);
    
    Optional<Result> findByStudentIdAndCourseId(Integer studentId, Integer courseId);
    
    List<Result> findByGradeGreaterThanEqual(Integer grade);
    
    Result save(Result result);
    
    void deleteById(ResultId id);
    
    void deleteByStudentIdAndCourseId(Integer studentId, Integer courseId);
    
    boolean existsById(ResultId id);
    
    boolean existsByStudentIdAndCourseId(Integer studentId, Integer courseId);
}
