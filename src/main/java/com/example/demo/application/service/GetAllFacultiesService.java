package com.example.demo.application.service;

import com.example.demo.application.usecase.GetAllFacultiesUseCase;
import com.example.demo.domain.model.Faculty;
import com.example.demo.domain.repository.FacultyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class GetAllFacultiesService implements GetAllFacultiesUseCase {

    private final FacultyRepository facultyRepository;

    @Autowired
    public GetAllFacultiesService(FacultyRepository facultyRepository) {
        this.facultyRepository = facultyRepository;
    }

    @Override
    public List<Faculty> execute() {
        return facultyRepository.findAll();
    }
}
