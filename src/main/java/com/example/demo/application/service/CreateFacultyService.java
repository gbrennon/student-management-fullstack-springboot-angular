package com.example.demo.application.service;

import com.example.demo.application.usecase.CreateFacultyUseCase;
import com.example.demo.domain.model.Faculty;
import com.example.demo.domain.repository.FacultyRepository;
import com.example.demo.exception.BadRequestException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class CreateFacultyService implements CreateFacultyUseCase {

    private final FacultyRepository facultyRepository;

    @Autowired
    public CreateFacultyService(FacultyRepository facultyRepository) {
        this.facultyRepository = facultyRepository;
    }

    @Override
    public Faculty execute(String name) {
        // Check if faculty with same name already exists
        if (facultyRepository.existsByName(name)) {
            throw new BadRequestException("Faculty with name '" + name + "' already exists");
        }

        Faculty faculty = new Faculty(name);
        return facultyRepository.save(faculty);
    }
}
