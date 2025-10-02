package com.example.demo.application.service;

import com.example.demo.application.usecase.UpdateFacultyUseCase;
import com.example.demo.domain.model.Faculty;
import com.example.demo.domain.repository.FacultyRepository;
import com.example.demo.exception.APIEntityNotFoundException;
import com.example.demo.exception.BadRequestException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UpdateFacultyService implements UpdateFacultyUseCase {

    private final FacultyRepository facultyRepository;

    @Autowired
    public UpdateFacultyService(FacultyRepository facultyRepository) {
        this.facultyRepository = facultyRepository;
    }

    @Override
    public Faculty execute(Integer id, String name) {
        Faculty faculty = facultyRepository.findById(id)
            .orElseThrow(() -> new APIEntityNotFoundException("Faculty with id " + id + " was not found"));

        if (name != null && !name.trim().isEmpty()) {
            // Check if another faculty with the same name already exists
            facultyRepository.findByName(name)
                .filter(existingFaculty -> existingFaculty.getId() != id)
                .ifPresent(existingFaculty -> {
                    throw new BadRequestException("Faculty with name '" + name + "' already exists");
                });

            // Use domain logic to change name
            faculty.changeName(name);
        }

        return facultyRepository.save(faculty);
    }
}
