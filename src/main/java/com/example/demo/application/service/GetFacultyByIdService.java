package com.example.demo.application.service;

import com.example.demo.application.usecase.GetFacultyByIdUseCase;
import com.example.demo.domain.model.Faculty;
import com.example.demo.domain.repository.FacultyRepository;
import com.example.demo.exception.APIEntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class GetFacultyByIdService implements GetFacultyByIdUseCase {

    private final FacultyRepository facultyRepository;

    @Autowired
    public GetFacultyByIdService(FacultyRepository facultyRepository) {
        this.facultyRepository = facultyRepository;
    }

    @Override
    public Faculty execute(Integer id) {
        return facultyRepository.findById(id)
            .orElseThrow(() -> new APIEntityNotFoundException("Faculty with id " + id + " was not found"));
    }
}
